---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73ee7e0bdf1d90e0ae55fbd013359b9eb36dc79aedbdf4637cf708805c0ee04e
title: Connect Quip User Engagement Metrics to Salesforce Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_collaboration_user_engagement_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_collaboration_user_engagement_metrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa90ab166e722ad8baed55fdfc09a685f0ee5167e4a0daba4412dd4845603dfb
description: To associate Quip user engagement metrics with a Salesforce record, link the Collaboration User Engagement Metric object to the Collaboration Document Metric Record object.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Connect Quip User Engagement Metrics to Salesforce Records

To associate Quip user engagement metrics with a Salesforce record, link the Collaboration User Engagement Metric object to the Collaboration Document Metric Record object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

1. To connect the Collaboration User Engagement Metric to the Collaboration Document Metric, use CRM Analytics.
    
    - Match the Quip Thread ID of the Collaboration User Engagement Metric to the Document ID of the Collaboration Document Metric.
    - Match the Metric Date fields on both objects.
2. Also in CRM Analytics, connect the Collaboration Document Metric to the Collaboration Document Metric Record.
    
    - Match the Id field from Collaboration Document Metric to the CollabDocMetricId field of the Collaboration Document Metric Record.
    - Match the Metric Date fields on both objects.

![Connect engagement metrics to Salesforce record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_metrics_connection_01.png)

Now the Collaboration User Engagement Metric has a record ID in the same row, which came from the Collaboration Document Metric Record table. This configuration creates the same data that was previously tracked through the CollabUserEngmntRecordLinks object.