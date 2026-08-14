import { GLView, type ExpoWebGLRenderingContext } from 'expo-gl';
import { Renderer } from 'expo-three';
import { useCallback, useEffect, useRef } from 'react';
import { PanResponder, StyleSheet, Text, View } from 'react-native';
import * as THREE from 'three';
import type { GardenTreeInfo } from '../models/garden';
import { colors } from '../theme/colors';

interface Props {
  trees: GardenTreeInfo[];
}

function treePosition(index: number, total: number): [number, number, number] {
  const cols = Math.ceil(Math.sqrt(Math.max(total, 1)));
  const row = Math.floor(index / cols);
  const col = index % cols;
  const spacing = 1.2;
  const x = (col - (cols - 1) / 2) * spacing;
  const z = (row - Math.floor(total / cols) / 2) * spacing;
  return [x, 0, z];
}

function createTreeMesh(): THREE.Group {
  const group = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.12, 0.5, 8),
    new THREE.MeshStandardMaterial({ color: '#5C4033' }),
  );
  trunk.position.y = 0.25;
  const foliage = new THREE.Mesh(
    new THREE.ConeGeometry(0.35, 0.9, 8),
    new THREE.MeshStandardMaterial({ color: '#2D8F4E' }),
  );
  foliage.position.y = 0.85;
  group.add(trunk, foliage);
  return group;
}

export function GardenScene({ trees }: Props) {
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<Renderer | null>(null);
  const treesGroupRef = useRef<THREE.Group | null>(null);
  const azimuth = useRef(Math.PI / 4);
  const elevation = useRef(Math.PI / 5);
  const distance = useRef(6);
  const frameRef = useRef<number>(0);
  const readyRef = useRef(false);

  const updateCamera = useCallback(() => {
    const cam = cameraRef.current;
    if (!cam) return;
    const d = distance.current;
    const y = d * Math.sin(elevation.current);
    const r = d * Math.cos(elevation.current);
    cam.position.set(
      r * Math.sin(azimuth.current),
      y + 1.5,
      r * Math.cos(azimuth.current),
    );
    cam.lookAt(0, 0.5, 0);
  }, []);

  const rebuildTrees = useCallback((scene: THREE.Scene, treeList: GardenTreeInfo[]) => {
    if (treesGroupRef.current) {
      scene.remove(treesGroupRef.current);
    }
    const group = new THREE.Group();
    treeList.forEach((_, i) => {
      const mesh = createTreeMesh();
      const [x, , z] = treePosition(i, treeList.length);
      mesh.position.set(x, 0, z);
      mesh.userData.index = i;
      group.add(mesh);
    });
    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(8, 32),
      new THREE.MeshStandardMaterial({ color: '#1A3D2A' }),
    );
    ground.rotation.x = -Math.PI / 2;
    group.add(ground);
    scene.add(group);
    treesGroupRef.current = group;
  }, []);

  const onContextCreate = useCallback(
    async (gl: ExpoWebGLRenderingContext) => {
      const renderer = new Renderer({ gl });
      renderer.setSize(gl.drawingBufferWidth, gl.drawingBufferHeight);
      rendererRef.current = renderer;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color('#0A1410');
      sceneRef.current = scene;

      const camera = new THREE.PerspectiveCamera(
        55,
        gl.drawingBufferWidth / gl.drawingBufferHeight,
        0.1,
        100,
      );
      cameraRef.current = camera;
      updateCamera();

      scene.add(new THREE.AmbientLight(0xffffff, 0.55));
      const sun = new THREE.DirectionalLight(0xffffff, 0.9);
      sun.position.set(4, 8, 4);
      scene.add(sun);

      rebuildTrees(scene, trees);
      readyRef.current = true;

      const render = () => {
        frameRef.current = requestAnimationFrame(render);
        updateCamera();
        renderer.render(scene, camera);
        gl.endFrameEXP();
      };
      render();
    },
    [rebuildTrees, updateCamera],
  );

  useEffect(() => {
    if (readyRef.current && sceneRef.current) {
      rebuildTrees(sceneRef.current, trees);
    }
  }, [trees, rebuildTrees]);

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (_, g) => {
        azimuth.current += g.dx * 0.008;
        elevation.current = Math.max(0.2, Math.min(1.2, elevation.current - g.dy * 0.008));
        distance.current = Math.max(3, Math.min(12, distance.current));
      },
    }),
  ).current;

  return (
    <View style={styles.wrap}>
      <View style={styles.glWrap} {...panResponder.panHandlers}>
        <GLView style={styles.gl} onContextCreate={onContextCreate} />
      </View>
      <Text style={styles.hint}>Drag to orbit · {trees.length} trees planted</Text>
      {trees.length === 0 && (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>Log salah on Today to plant your first tree.</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1 },
  glWrap: { flex: 1, borderRadius: 20, overflow: 'hidden', borderWidth: 1, borderColor: colors.border },
  gl: { flex: 1 },
  hint: { color: colors.textMuted, fontSize: 12, textAlign: 'center', marginTop: 8 },
  empty: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emptyText: { color: colors.textMuted, textAlign: 'center', fontSize: 15 },
});
