import { useMemo } from "react";

import { ResponsiveEChartsRenderer } from "metabase/visualizations/components/EChartsRenderer";
import { getBoxPlotOption } from "metabase/visualizations/echarts/box/option";
import type { VisualizationProps } from "metabase/visualizations/types";

import { BOX_PLOT_DEFINITION } from "./chart-definition";

export function BoxPlot({ series }: VisualizationProps) {
  const option = useMemo(() => getBoxPlotOption(series), [series]);
  return <ResponsiveEChartsRenderer option={option} />;
}

Object.assign(BoxPlot, BOX_PLOT_DEFINITION);
