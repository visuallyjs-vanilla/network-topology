import { Base, isNode, isGroup, isEdge, VanillaInspector, Surface } from "@visuallyjs/browser-ui";
import {
    PROPERTY_NAME, PROPERTY_DETAILS, PROPERTY_FILL, PROPERTY_OUTLINE,
    PROPERTY_LABEL, PROPERTY_LINE_STYLE, PROPERTY_COLOR,
    EDGE_TYPE_PLAIN, EDGE_TYPE_SOURCE_ARROW, EDGE_TYPE_TARGET_ARROW, EDGE_TYPE_BOTH_ARROWS
} from "./constants";

const TMPL_NODE_GROUP = `
    <div class="vjs-network-topology-inspector">
        <div>Name</div>
        <input type="text" vjs-att="${PROPERTY_NAME}" vjs-focus="true"/>
        <div>Fill color</div>
        <input type="color" vjs-att="${PROPERTY_FILL}"/>
        <div>Outline color</div>
        <input type="color" vjs-att="${PROPERTY_OUTLINE}"/>
        <div>Details</div>
        <textarea rows="10" vjs-att="${PROPERTY_DETAILS}"></textarea>
    </div>
`;

const TMPL_EDGE = `
    <div class="vjs-network-topology-inspector">
        <div>Label</div>
        <input type="text" vjs-att="${PROPERTY_LABEL}"/>
        <div>Line style</div>
        <select vjs-att="${PROPERTY_LINE_STYLE}">
            <option value="${EDGE_TYPE_PLAIN}">Plain</option>
            <option value="${EDGE_TYPE_SOURCE_ARROW}">Source Arrow</option>
            <option value="${EDGE_TYPE_TARGET_ARROW}">Target Arrow</option>
            <option value="${EDGE_TYPE_BOTH_ARROWS}">Both Arrows</option>
        </select>
        <div>Line color</div>
        <input type="color" vjs-att="${PROPERTY_COLOR}"/>
        <div>Details</div>
        <textarea rows="10" vjs-att="${PROPERTY_DETAILS}"></textarea>
    </div>
`;

export class NetworkTopologyInspector extends VanillaInspector {
    constructor(surface: Surface, container: HTMLElement) {
        super({
            ui: surface as any,
            container,
            templateResolver: (obj: Base) => {
                if (isNode(obj) || isGroup(obj)) {
                    return TMPL_NODE_GROUP;
                } else if (isEdge(obj)) {
                    return TMPL_EDGE;
                }
                return "";
            }
        });
    }
}
