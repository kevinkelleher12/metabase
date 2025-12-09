import { t } from "ttag";

//import { GRAPH_GOAL_SETTINGS } from "metabase/visualizations/lib/settings/goal";
import {
  GRAPH_AXIS_SETTINGS,
  GRAPH_DATA_SETTINGS,
  //GRAPH_DISPLAY_VALUES_SETTINGS,
  //TOOLTIP_SETTINGS,
} from "metabase/visualizations/lib/settings/graph";
import {
  getDefaultSize,
  getMinSize,
} from "metabase/visualizations/shared/utils/sizes";
import type {
  VisualizationDefinition,
  VisualizationSettingsDefinitions,
} from "metabase/visualizations/types";
import { isMetric } from "metabase-lib/v1/types/utils/isa";

export const BOX_PLOT_DEFINITION: VisualizationDefinition = {
  getUiName: () => t`Box`,
  identifier: "box",
  iconName: "model", //todo
  minSize: getMinSize("box"),
  defaultSize: getDefaultSize("box"),
  settings: {
    //...GRAPH_GOAL_SETTINGS, //todo
    ...GRAPH_AXIS_SETTINGS,
    ...GRAPH_DATA_SETTINGS, //todo allow boxes to be vertical or horizontal
    //...GRAPH_DISPLAY_VALUES_SETTINGS, //todo
    //...TOOLTIP_SETTINGS, //todo
  } as unknown as VisualizationSettingsDefinitions,
  isSensible: ({ cols, rows }) => {
    return (
      rows.length >= 1 && cols.length >= 1 && cols.filter(isMetric).length === 1
    );
  },
  maxMetricsSupported: 1,
  checkRenderable: () => {}, //todo
  isLiveResizable: () => false,
};
