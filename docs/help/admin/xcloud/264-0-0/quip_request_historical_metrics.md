---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79d1f426886ebbf0158c4458cc74849ae6cf68a253c69c4f399cdafdd88dc24e
title: Request Historical Engagement Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_request_historical_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_request_historical_metrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f17f5c8c0852a3ce38610bc1685ac2373357e20b8025e371fed7e8cd774a6cc1
description: Quip captures 30 days of historical engagement metrics automatically. If you want a more comprehensive view of your user engagement, you can request additional historical metrics from the Quip Admin Console.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Request Historical Engagement Metrics

Quip captures 30 days of historical engagement metrics automatically. If you want a more comprehensive view of your user engagement, you can request additional historical metrics from the Quip Admin Console.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

1. Go to [https://admin.quip.com](https://admin.quip.com).
2. Log in using your Quip admin email and password.
3. From Settings, select **Salesforce**.
4. Under Historical Engagement Metrics, select the org that you want metrics for.
5. Enter up to five dates that you want metrics for.
    
    - Enter dates in YYYY-MM-DD format, separated by semicolons (;).
    - Metrics are aggregated for a given day in Coordinated Universal Time (UTC). If you're having trouble getting metrics for a date, try requesting metrics for one day before or one day after the original date that you entered.
    - You can request metrics only one time every 24 hours.
    - You can request metrics only for dates that are more than 30 days ago but less than one year ago.
6. Click **Request Metrics**.

Metrics usually appear in your Salesforce org after 36 hours. To view your request history and each request’s status, expand **Request History**.