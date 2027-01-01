---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e12ed0acdb7b204b90f7465b38bea785420ac9a5410fac40f68748a2512b51fd
title: Service Insights Considerations and Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_insights_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_insights_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3776c258951eb3288ceadd989942323ebdc46ae263bbf16470ab9113b10641c
description: Use the information in this section to ensure your org is set up correctly before you begin installation. To support your installation and visualizations, review the requirements for Data 360, Tableau Next, and your industry data.
products:
  - Service Cloud
release: "264"
---
# Service Insights Considerations and Requirements

Use the information in this section to ensure your org is set up correctly before you begin installation. To support your installation and visualizations, review the requirements for Data 360, Tableau Next, and your industry data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Service Insights is for Service Cloud users only.

## Service Insights Dashboards Requirements

To view data in the Service Insights dashboards, you need to have the features associated with the dashboards configured and populated with data. If you need to enable Agentforce agents, see [Set Up A Service Agent](https://help.salesforce.com/s/articleView?id=service.service_agent_setup.htm&language=en_US).

If you configure survey data after installing the Service Insights app and you want to see that data in dashboards, follow the instructions below:

- For components that display CSAT: If you later want to include survey data, generate surveys and get survey responses; install a fresh instance of Service Insights.
- For Knowledge dashboards: If you have the Service data kit installed, upgrade or reinstall it to access the Knowledge bundle in version 3.0 or later of the data kit. After you upgrade the data kit, Data 360 starts to capture Knowledge Article Engagement data from that time forward so that you can view engagement insights in your Knowledge dashboard.

## Service Data Kit

The Service data kit may have updates each release, so always check to make sure your org has the latest version installed.

The Service data kit installs the Service and Knowledge data bundle. The Service bundle includes data streams that create DMOs and mappings for data on cases, support reps, surveys, and more. The Knowledge bundle installs seven data streams related to Knowledge and data categories.

View the data streams, data lake objects, data model objects, and batch transforms in Data Cloud. Open Data 360 and use the Data Streams and Data Model Objects tabs to view the data mappings, relationships, and data field specifics.