---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bb4761fe84ce9d71aee765f5b8724a2e4c3079d4b9fa755603a79fcc23fd295
title: Enable Sharing Inheritance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_security_datasets_sharing_getting_started.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_security_datasets_sharing_getting_started.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ce2db4d3f6d18416cad28adb9ee2bd66c53cb75109f2523b426a830150f9018
description: Turn on sharing inheritance and select the objects to use as a sharing source. Sharing inheritance is on by default in new Salesforce orgs.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Enable Sharing Inheritance

Turn on sharing inheritance and select the objects to use as a sharing source. Sharing inheritance is on by default in new Salesforce orgs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note We recommend that you test in a sandbox environment before rolling out sharing inheritance to production. Test your particular use cases against your org’s security model and data to make sure that sharing inheritance works for you.

## Turn On Sharing Inheritance

1. From Setup, in the Quick Find box, enter Analytics, and then click **Settings**.
2. Select **Inherit sharing from Salesforce**, and click **Save**.

## Enable Sharing Inheritance for Synced Objects

If your org has Data Sync enabled, enable sharing inheritance for each object that you want to use as a sharing source.

1. In CRM Analytics Studio, click **Data Manager**.
2. In Data Manager, click **Connect**.
3. On the right end of the row for the object you want to enable, click the dropdown list.
4. Click **Row Level Sharing**.
5. Click **Sharing inheritance on**.
6. Click **Save**.