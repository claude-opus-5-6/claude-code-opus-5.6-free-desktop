export function createThreeDBuildManifest(title, primitiveCount = 6) {
  const count = Math.max(1, Math.min(64, Number(primitiveCount) || 6));
  const nodes = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    nodes.push({
      id: `mesh_${i + 1}`,
      geometry: i % 2 === 0 ? "box" : "cylinder",
      position: [Number((Math.cos(angle) * 3.5).toFixed(3)), 0.5, Number((Math.sin(angle) * 3.5).toFixed(3))],
      material: i % 3 === 0 ? "terracotta-matte" : "slate-anodized",
    });
  }
  return {
    schema: "claude-3d-builds/v1",
    model: "claude-opus-5-6",
    title: String(title || "Untitled Scene"),
    camera: { fov: 45, position: [6, 5, 8], target: [0, 0.5, 0] },
    nodes,
  };
}
