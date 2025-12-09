import type { BoxplotSeriesOption, ScatterSeriesOption } from "echarts/charts";
import type { DatasetComponentOption } from "echarts/components";
import type { EChartsCoreOption } from "echarts/core";
import type { OptionSourceData } from "echarts/types/src/util/types";

import type { Series } from "metabase-types/api";

export const getBoxPlotOption = (series: Series): EChartsCoreOption => {
  const [
    {
      data: { rows },
    },
  ] = series;
  const datasetOption: DatasetComponentOption[] = [
    {
      source: [rows.map((row) => row[1])] as OptionSourceData, //todo fixme
    },
    {
      transform: {
        type: "boxplot",
        config: {},
        print: true,
      },
    },
    {
      fromDatasetIndex: 1,
      fromTransformResult: 1,
    },
  ];
  const boxSeriesOption: BoxplotSeriesOption = {
    type: "boxplot",
    //layout
    datasetIndex: 1,
  };
  const scatterSeriesOption: ScatterSeriesOption = {
    type: "scatter",
    datasetIndex: 2,
  };
  return {
    dataset: datasetOption,
    series: [boxSeriesOption, scatterSeriesOption],
    xAxis: {
      type: "category",
    },
    yAxis: {
      type: "value",
    },
  };
};
