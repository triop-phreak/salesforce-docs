---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 331463a238640f156bb0d60c45c4b20d5af4aa8011fc3e155565e5a4bcebcb8d
title: Chart Colors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/charting/pages-charting-appearance-colors.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-charting-appearance-colors.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 761bb4e33efd21a7a1839f3f384c6dfe80c076b79ef3da5e207cd43394199f12
products:
  - Salesforce Platform
---

# Chart Colors

By default, chart colors match those of the built-in reporting and analytics charts so that you can create visually-consistent dashboards. If you want to create your own color scheme you can customize the colors of most chart elements.

To provide a set of color definitions to draw data series elements (bars, pie wedges, and so on), use the `colorSet` attribute. Set `<apex:chart colorSet="...">` to specify the colors to be used for every data series in a chart. Set `colorSet` on a data series component to specify colors for that series only.

A `colorSet` is a string that is a comma-delimited list of HTML-style hexadecimal color definitions. For example, `colorSet="#0A224E,#BF381A,#A0D8F1,#E9AF32,#E07628"`. Colors are used in sequence. When the end of the list is reached, the sequence starts over at the beginning.

Here’s a pie chart that uses a custom color scheme for the pie wedge colors:

![Pie Chart with Custom Colors](https://developer.salesforce.com/media/salesforce-pages-developers-guide/pages_charting_pie_chart_colorset.png)

```visualforce
<apex:pageBlockSection title="Simple colorSet Demo">
    <apex:chart data="{!pieData}" height="300" width="400" background="#F5F5F5">
        <apex:legend position="left"/>
        <apex:pieSeries labelField="name" dataField="data1"
            colorSet="#37241E,#94B3C8,#4D4E24,#BD8025,#816A4A,#F0E68C"/>
    </apex:chart>
</apex:pageBlockSection>

```

Use the `background` attribute to set a background color for the entire chart.

You can use a `colorSet` with all data series components except `<apex:radarSeries>`. Additional `colorSet` details and further options for configuring colors of other chart elements are described for specific data series components.

