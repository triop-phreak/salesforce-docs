---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d59f8362024a84020d714042738eed96cfdfb7c6f5e1b29975d3c08586b6c97
title: Report Chart
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_report_chart.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_report_chart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71c9eabf7117d703c6e8d834b1a05a5c92edcdba4fe2a829a8c055a6b924ffe6
description: Use the Report Chart component to add reports to your site pages. Display the reports that you set up in your Salesforce org’s public folder.
products:
  - Experiences
release: "264"
---
# Report Chart

Use the Report Chart component to add reports to your site pages. Display the reports that you set up in your Salesforce org’s public folder.

When you click a report, you see the Report Detail page, which shows the Report Summary component. The report summary includes details from the source report in Salesforce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note In Report Chart properties, only the reports that have a chart appear on the dropdown list.

1. Drag the Report Chart component to the page, and select it.
2. In the property editor, configure the properties for the component.
    
     
    | Property | Details |
    | --- | --- |
    | Report Name | Reports with charts that are available for use in the site. |
    | Filter By | Setting a filter on the report chart data is supported only for record pages. If you set a filter option, the Report Chart component displays only that filtered data to users. |
    | Refresh Time (Minutes) | The number of minutes between each report refresh. |
    | Show report name | Adds the report name to the site page. |
    | Show refresh button | Shows a refresh button, so users can refresh the chart. |
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_warning.png)
    
    Warning Before Spring '25, Instead of a report’s developer name, the Report Chart component uses the ID of an associated report to populate the component. If a site page is deployed to another environment (such as from Sandbox to Production), the component breaks if the target org doesn't contain a report with the same ID. If the target org contains a different report that uses the same ID as the source org, the component references the wrong report.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Report Chart component:

![Report Chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/report_chart.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Starting Spring '25, the developer name is supported for Report Charts. However, the Report Chart component won't render on the site if it's in a private folder (This can happen if you move the report chart to a private folder after adding it to a site) or if it contains a duplicate developer name. In both cases, you can't retrieve the Report Chart ID.