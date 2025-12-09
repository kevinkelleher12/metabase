# High level

- Create visualization in `frontend/src/metabase/visualizations/visualizations`
- Register the visualization in `frontend/src/metabase/visualizations/register.js`
  - Todo also `frontend/src/metabase/static-viz/register.js`?
- Todo need any changes on backend?

## Creating the visualization

The visualization has type `Visualization` (defined in `frontend/src/metabase/visualizations/types/visualization.ts`), which is 1. a React component and 2. a `VisualizationDefinition`.

### Creating the React component

If using ECharts and adding a new series type, you'll need to add it in `frontend/src/metabase/visualizations/echarts/index.ts`.

### Creating the VisualizationDefinition

- `getUiName`: function that returns the name of the visualization to display in the UI, use ttag for i18n
- `name`: doesn't appear to be used anywhere?
- `noun`: doesn't appear to be used anywhere?
- `identifier`: update `VisualizationDisplay` in `frontend/src/metabase-types/api/visualization.ts`
- `aliases`: todo used for maps but I'm not sure how it works. different names to use when calling visualizations.get
- `iconName`: pick an existing icon, or add a new one in `frontend/src/metabase/ui/components/icons/Icon/icons`
- `minSize`: object with `width` and `height` to indicate the minimum size of the visualization in the dashboard grid. Use `frontend/src/metabase/visualizations/shared/utils/sizes/getMinSize` and update `metabase/src/metabase/dashboards/constants.cljc`
- `defaultSize`: object with `width` and `height` to indicate the default size of the visualization in the dashboard grid. Use `frontend/src/metabase/visualizations/shared/utils/sizes/getDefaultSize` and update `metabase/src/metabase/dashboards/constants.cljc`
- `settings`: object mapping setting ID (e.g. `"graph.x_axis.title_text"`) to `VisualizationSettingDefinition`, which is an object with keys:
  - `section`: string to divide settings into tabs in the settings panel
  - `group`: string to divide settings into groups within a tab in the settings panel
  - `index`: optional number to sort the settings for display within a group
  - `title`: string to display as the label for the setting in the settings panel
  - `widget`: string identifying the Widget component to use to display the setting in the settings panel, see `frontend/src/metabase/visualizations/lib/settings.js`
    - or a custom controlled React component that accepts `value` as a prop and calls `onChange` when the value changes
  - `props`: optional object to pass as props to the widget component
  - `getProps`: optional function to compute additional props to pass to the widget component
  - `readDependencies`: optional array of setting IDs that this setting depends on
  - `isValid`: optional function to determine if stored setting is valid; if invalid, fall back to default
  - ...todo add more...
- `isSensible`: function to determine if the visualization is sensible for the given data, used (mostly?) in the query builder
- `maxMetricsSupported`: optional. While this seems to overlap with `isSensible`, it can be used to determine whether the visualization _would be_ sensible if adding an additional metric, enabling better UX
- `maxDimensionsSupported`: optional. See above.
- `checkRenderable`: function that should throw an error (possibly a `ChartSettingsError`) if the visualization is not renderable with the given data and settings
- `hasEmptyState`: if throwing a `ChartSettingsError` in `checkRenderable`, `hasEmptyState` should be `true`, and you should update `frontend/src/metabase/visualizations/components/EmptyVizState/utils.ts`
- `supportsVisualizer`: whether the visualization supports the visualizer. Defaults to `false`. To support the visualizer, first you need to create a file to add compatibility in `frontend/src/metabase/visualizer/visualizations`, then reference that file's methods in `frontend/src/metabase/visualizer/visualizer.slice.ts`
- `transformSeries`: optional function to transform the series before rendering; can be used to transform the series before computing the settings
- `noHeader`: if `true`, the visualization will be responsible for rendering the header. This could be used theoretically to align the legend with `DashCardMenu` (aka `actionButtons`) in the case that there is no title (but I think there's a bug and this doesn't work?)
- `disableClickBehavior`: whether to disable editing the visualization's click behavior on a dashboard. Defaults to `false`.
- `hidden`: whether to hide the visualization in the visualization picker sidebar. Defaults to `false`.
- `canSavePng`: whether the visualization can be download as a PNG image. Defaults to `true`.
- `disableSettingsConfig`: whether to disable editing the visualization's settings on a dashboard. Defaults to `false`.
- `supportPreviewing`: whether to support toggling a preview of the visualization on a dashboard. Only `true` for `IframeViz` (and might not make much sense for other visualizations)
- `isLiveResizable`: return `false` to debounce resizing in the query builder. Defaults to `true`. Doesn't seem to be critical functionality?
- `onDisplayUpdate`: optional function to update the visualization's settings when the display type is changed.

## Todos

- Add stories, tests? Docs?
- Events?
- Static viz?
