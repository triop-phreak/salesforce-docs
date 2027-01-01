---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d35644b0bf9a725a04a7269749a2267013b5d1e96fff83c76ef56a356d9aeda
title: Data Template Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_data_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_data_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8558d5827ed3c687202359829c230e440fc65e64d3fa62431be82c4636cae731
description: Data templates are similar to app templates, with a few key differences.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Data Template Features

Data templates are similar to app templates, with a few key differences.

Data templates can contain one or more of these assets: data connectors, data prep recipes, and datasets. [Get Started with Data Integration](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_get_started.htm&type=5&language=en_US).

For data template limits, see [Data Pipelines Limits](https://help.salesforce.com/s/articleView?id=analytics.bi_limits.htm&type=5&language=en_US).

For data template limitations, see [Data Pipelines Limitations](https://help.salesforce.com/s/articleView?id=analytics.bi_limitations.htm&type=5&language=en_US)

## How are Data Templates different from App Templates

Data templates and app templates are designed to save you time with prepackaged assets and logic tailored for specific use-cases. Both template types use the same internal framework, making them configurable and customizable.

Check out this breakdown of key template features:

  
| Template Feature | App Template | Data Template |
| --- | --- | --- |
| Data sync | ![Checkmark denoting availability](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png) | ![Checkmark denoting availability](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png) |
| Data sync limits | 100 mb/day | 10 gb/day |
| Visualization assets: lens and dashboards | ![Checkmark denoting availability](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png) |   |
| Data assets: recipes and datasets | ![Checkmark denoting availability](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png) | ![Checkmark denoting availability](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png) |
| Template Rules Engine | ![Checkmark denoting availability](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png) | ![Checkmark denoting availability](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png) |
| Monitor and troubleshoot templated app creation | ![Checkmark denoting availability](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png) | ![Checkmark denoting availability](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png) |

For more information on templates, see the [Analytics Template Developer Guide](https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/guide/bi-templatesdev-intro-wave-templates.html).