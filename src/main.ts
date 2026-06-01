import './style.css'
import { createSurface, ShapePalette } from "@visuallyjs/browser-ui";
import modelOptions from "./model-options";
import renderOptions from "./render-options";
import { NetworkTopologyInspector } from "./inspector";

const app = document.querySelector<HTMLDivElement>('.vjs-network-topology')!;
const canvas = app.querySelector<HTMLDivElement>('.vjs-network-topology-canvas')!;
const shapePaletteContainer = app.querySelector<HTMLDivElement>('.vjs-shape-palette')!;
const inspectorContainer = app.querySelector<HTMLDivElement>('.vjs-network-topology-inspector-container')!;

const surface = createSurface(canvas, renderOptions, modelOptions);

new ShapePalette(surface, {
    container: shapePaletteContainer,
    mode: "draw"
});

new NetworkTopologyInspector(surface, inspectorContainer);

surface.model.load({ url: "/network-1.json" });
