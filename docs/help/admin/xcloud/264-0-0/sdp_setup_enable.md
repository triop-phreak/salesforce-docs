---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3889424def1b4a0a4a2be9c3e518ccb9b67a774aae9568c465386eeeea0df302
title: Enable Data Pipelines and Output Connectors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_setup_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_setup_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f03f932dea8bfb814b7f9ff32558945b9da12215009f9ad1af8c01ed5cf5c81
description: To use Data Pipelines, you must enable it first.
products:
  - Cross Cloud
release: "264"
---
# Enable Data Pipelines and Output Connectors

To use Data Pipelines, you must enable it first.

1. From Setup, in the Quick Find box, enter Data Pipelines, and then select **Getting Started**.
    
    To see this option, you must be assigned the Data Pipelines Base User permission set license or the Data Pipelines Add On permission set.
2. Enable Data Pipelines.
3. To let users write data to targets, select the output connectors.
    
    For example, select Salesforce to write data to Salesforce. If you don’t enable output connectors, users can only write data to datasets.
    
    ![The Getting Started page after Data Pipelines has been enabled showing options to enable the output connectors and details of product use and limits.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/sdp_getting_started.png)

#### See Also

- [Connect to a Data Source or Target](https://help.salesforce.com/s/articleView?id=xcloud.sdp_prepare_connect.htm&release=264.0.0&type=5 "Use the Salesforce Data Pipelines connectors to connect data inside and outside of Salesforce. You can access data in your local Salesforce org, external orgs, and other sources, such as apps, data warehouses, and database services.")