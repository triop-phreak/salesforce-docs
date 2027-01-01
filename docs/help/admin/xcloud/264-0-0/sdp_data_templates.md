---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 246c33cc82db0c2edfb71c3fd54718bc27fd2c4c0a1b638c0c7dd071244ec1ee
title: Data Template Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_data_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_data_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 908934b34be607c7fb537a7e17968ff675446a8b89e4d0ebfd8a38bf248e7ac2
description: Data templates are similar to app templates, with a few key differences.
products:
  - Cross Cloud
release: "264"
---
# Data Template Features

Data templates are similar to app templates, with a few key differences.

Data templates can contain one or more of these assets: data connectors, data prep recipes, and datasets. For more details on data assets, see [Modify and Enrich Data with Recipes](https://help.salesforce.com/s/articleView?id=xcloud.sdp_enrich_data_with_recipes.htm&type=5&language=en_US).

For data template limits, see [Data Pipelines Limits](https://help.salesforce.com/s/articleView?id=xcloud.sdp_limits.htm&type=5&language=en_US).

For data template limitations, see [Data Pipelines Limitations](https://help.salesforce.com/s/articleView?id=xcloud.sdp_limitations.htm&type=5&language=en_US)

## How are Data Templates different from App Templates

Data templates and app templates are designed to save you time with prepackaged assets and logic tailored for specific use-cases. Both template types use the same internal framework, making them configurable and customizable.

Check out this breakdown of key template features:

  
| Template Feature | App Template | Data Template |
| --- | --- | --- |
| Data sync | ![Checkmark denoting availability](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/_corporate/images/checkmark.png) | ![Checkmark denoting availability](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/_corporate/images/checkmark.png) |
| Data sync limits | 100 mb/day | 10 gb/day |
| Visualization assets: lens and dashboards | ![Checkmark denoting availability](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/_corporate/images/checkmark.png) |   |
| Data assets: recipes and datasets | ![Checkmark denoting availability](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/_corporate/images/checkmark.png) | ![Checkmark denoting availability](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/_corporate/images/checkmark.png) |
| Template Rules Engine | ![Checkmark denoting availability](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/_corporate/images/checkmark.png) | ![Checkmark denoting availability](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/_corporate/images/checkmark.png) |
| Monitor and troubleshoot templated app creation | ![Checkmark denoting availability](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/_corporate/images/checkmark.png) | ![Checkmark denoting availability](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/_corporate/images/checkmark.png) |

For more information on templates, see the [Analytics Template Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_wave_templates.meta/bi_dev_guide_wave_templates/bi_templatesdev_intro_wave_templates.htm).