---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84446ad65fcca45a2f8870041b04bc92db576f88122453a921c155f28edae77f
title: apex:gaugeSeries
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-gaugeseries.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-gaugeseries.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38064c31b0d1f4ee08df24813c9c3dfcbf22fe2abdeb92ab5dc983026b03a013
products:
  - Salesforce Platform
---

# apex:gaugeSeries

A data series that shows progress along a specific metric. At a minimum you must specify the fields in the data collection to use as label and value pair for the gauge level to be shown. The readability of a gauge chart benefits when you specify meaningful values for the minimum and maximum along the associated `<apex:axis>`, which must be of type "gauge".

**Note:** This component must be enclosed within an `<apex:chart>` component. You should put only one `<apex:gaugeSeries>` in a chart.

## Example

```apex
<!-- Page: -->
<apex:chart height="250" width="450" animate="true" legend="true" data="{!data}">
    <apex:axis type="gauge" position="left" margin="-10" 
        minimum="0" maximum="100" steps="10"/>
    <apex:gaugeSeries dataField="data1" highlight="true" tips="true" donut="25" 
        colorSet="#F49D10, #ddd">
        <apex:chartLabel display="over"/>
    </apex:gaugeSeries>
</apex:chart>
```

## Attributes

|Attribute Name|Attribute Type|Description|Required?|API Version|Access|
|--------------|--------------|-----------|---------|-----------|------|
|`colorSet`|String|A set of color values used as the gauge level fill colors. Colors are specified as HTML-style (hexadecimal) colors, and should be comma separated. For example, `#00F,#0F0`.| |26.0||
|`dataField`|String|The field in the records provided in the chart data from which to retrieve the data value for the gauge level. Only the first record is used.|Yes|26.0||
|`donut`|Integer|An integer representing the radius of the hole to place in the center of the gauge chart, as a percentage of the radius of the gauge. The default of 0 creates a gauge chart with no hole, that is, a half-circle.| |26.0||
|`highlight`|Boolean|A Boolean value that specifies whether each gauge level should be highlighted when the mouse pointer passes over it. If not specified, this value defaults to true.| |26.0||
|`id`|String|An identifier that allows the chart component to be referenced by other components on the page.| |26.0|global|
|`labelField`|String|The field in the records provided in the chart data from which to retrieve the label for the gauge level. Only the first record is used. If not specified, this value defaults to "name".| |23.0||
|`needle`|Boolean|A Boolean value that specifies whether to show the gauge needle or not. Defaults to false, don't show the needle.| |26.0||
|`rendered`|Boolean|A Boolean value that specifies whether the chart series is rendered in the chart. If not specified, this value defaults to true.| |26.0||
|`rendererFn`|String|A string that specifies the name of a JavaScript function that augments or overrides how gauge elements are rendered. Implement to provide additional styling or to augment data.| |26.0||
|`tips`|Boolean|A Boolean value that specifies whether to display a tooltip for the gauge level when the mouse pointer passes over it. The format of the tip is \<labelField>: \<dataField>. If not specified, this value defaults to true.| |26.0||

**See Also**  


-   [apex:axis](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-axis.md)
-   [apex:chart](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-chart.md)
-   [Gauge Charts](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/charting/pages-charting-appearance-gauge-charts.md)
-   [Visualforce Charting](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/charting/pages-charting.md)

