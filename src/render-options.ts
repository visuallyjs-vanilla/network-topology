import { NETWORK_GROUP_SHAPES } from "./network-group-shapes";
import { NETWORK_SHAPES } from "./network-shapes";
import edgeMappings from "./edge-mappings";
import {
    BackgroundPlugin, DiagramToolsPlugin, EVENT_CANVAS_CLICK,
    GeneratedGridBackground, LassoPlugin, MiniviewPlugin, ControlsPlugin,
    Surface, type VanillaSurfaceOptions
} from "@visuallyjs/browser-ui";
import { GRID_SIZE } from "./constants";
import viewOptions from "./view-options";

const renderOptions: VanillaSurfaceOptions = {
    useModelForSizes: true,
    useSvgContainer: true,
    grid: { size: GRID_SIZE },
    shapes: { sets: [NETWORK_GROUP_SHAPES, NETWORK_SHAPES], showLabels: false },
    edges: { propertyMappings: edgeMappings(), editable: true, deleteButton: "hover" },
    plugins: [
        DiagramToolsPlugin.type,
        { type: BackgroundPlugin.type, options: { type: GeneratedGridBackground.type } },
        LassoPlugin.type,
        { type: MiniviewPlugin.type, options: { container: document.querySelector<HTMLDivElement>('.vjs-miniview')! } },
        { type: ControlsPlugin.type, options: { container: document.querySelector<HTMLDivElement>('.vjs-controls')! } }
    ],
    consumeRightClick: false,
    events: { [EVENT_CANVAS_CLICK]: (s: Surface) => s.model.clearSelection() },
    zoomToFit: true,
    view: viewOptions
};

export default renderOptions;
