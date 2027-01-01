---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1dc743a91f35a7cd6f186ccc422b58c9b393ed74cf24eab37719d2c808c0ce3c
title: Using the Personalization Pipeline Intelligence Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_analytics_pers_pipeline_intelligence_using.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_analytics_pers_pipeline_intelligence_using.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7f097b21a29bdba5c0ce26734f8e9112418eb7021ad08f47a644e22114d87e0
description: Use the Personalization Pipeline Intelligence dashboard to gain insights around the health and usage of your personalization pipeline.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Using the Personalization Pipeline Intelligence Dashboard

Use the Personalization Pipeline Intelligence dashboard to gain insights around the health and usage of your personalization pipeline.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_important.png)

Important Using the Personalization Pipeline Intelligence Dashboard requires assignment of the Personalization Intelligence User license.

The Date Range filter in the upper right-hand corner of the dashboard is global. Modifying this filter changes the timeframe used to display all dashboard metrics.

## Request and Personalization Point Metrics

The top section of the dashboard shows total request and total personalization point metrics. You can filter Personalization Request or Personalization Point metrics by personalization type or for a specific personalization point.

 
| Metric | Description |
| --- | --- |
| Total Personalization Requests | The total number of requests serviced by a personalization point or group of personalization points. |
| Total Personalization Points | The total number of unique personalization points serviced over the personalization pipeline. |

This section provides a graphical view of personalization request or personalization point metrics based on your selected date range and filter settings. Clicking Total Personalization Requests or Total Personalization Points toggles the graph to show data for that metric over the specified date range and using any selected filter settings.

![Image showing the top portion of the personalization pipeline metrics and graphical representation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_analytics_pipeline_request_and_point_metrics.png)

## Daily Uniques Individual Metrics

The middle section of the dashboard shows daily unique individual metrics. These are individuals whose activity has resulted in personalization service.

 
| Metric | Description |
| --- | --- |
| Avg. Number of Unique Individuals / Day | The total number of unique personalization points serviced over the personalization pipeline. |

This section provides a graphical view of daily unique individuals for the specified date range.

![Image showing the middle portion of the personalization pipeline intelligence dashboard metrics and graphical represntation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_analytics_pipeline_daily_unique_indiv_metrics.png)

## All Data Table

The bottom of the dashboard provides metrics in a table based on the specified date range and using any selected filter settings.

 
| Metric | Description |
| --- | --- |
| Personalization Point | The name assigned to the personalization point when it was created. |
| Personalization Point ID | An auto-generated ID assigned to the personalization point when it was created. |
| Personalization Decision | The name assigned to the personalization point when it was created. |
| Personalization Decision ID | An auto-generated ID assigned to the personalization decision when it was created. |
| Personalization Requests | The total number of personalization requests serviced by the personalization point within the selected timeframe. |

#### See Also

- [Install a Personalization Pipeline Intelligence Dashboard](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_install_pers_pipeline_dashboard.htm&release=264.0.0&type=5 "Install the Personalization Pipeline Intelligence dashboard to view pipeline intelligence personalization metrics. You can install one pipeline intelligence dashboard in a data space.")
- [Customize Permission Sets](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_permission_set_create.htm&release=264.0.0&type=5 "While the standard permission sets cover most use cases, you can clone a permission set to create a custom version with more granular control.")
- [Open a Personalization Pipeline Intelligence Dashboard](https://help.salesforce.com/s/articleView?id=mktg.persnl_analytics_pers_intelligence_app_open.htm&release=264.0.0&type=5 "View pipeline metrics in a Personalization Pipeline Intelligence dashboard created for a specific data space. Before opening the dashboard, you must first install it from Salesforce Personalization Setup.")