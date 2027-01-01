---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cbfe419e77a7566686e11f70d4ecd7ab4d76a0a71990e915f2d15626de6de34
title: Enable Data Sync and Connections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_enable_replication.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_enable_replication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99ccdc2ad5b9ad6828834e8acc49939aa157721c43b54c2c5ffea1f6b370fdc1
description: Data Sync is enabled by default if you turned on CRM Analytics after the Winter ’20 release. If you turned on CRM Analytics before the Winter ’20 release, manually enable Data Sync and Connections to optimize your dataflows and connect to external data.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Enable Data Sync and Connections

Data Sync is enabled by default if you turned on CRM Analytics after the Winter ’20 release. If you turned on CRM Analytics before the Winter ’20 release, manually enable Data Sync and Connections to optimize your dataflows and connect to external data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d139055e47">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139055e47 ">To enable data sync and connections:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139055e47 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)

Important Before you enable Data Sync, we recommend that you read [Understand What Happens When you Enable Data Sync and Connections](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_understand_enable_replication.htm&type=5&language=en_US).

1. From Setup, enter Analytics in the Quick Find box, then select **Settings**.
2. Select **Enable Data Sync and Connections**.
3. Save your changes.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)

Important After you enable Data Sync and Connections, make sure that you run data sync before your dataflows next run. Dataflows with sfdcDigest nodes fail until data sync has run and completed for the first time.

- **[Understand What Happens When You Enable Data Sync and Connections](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_understand_enable_replication.htm&release=264.0.0&type=5)**  
    Data Sync is enabled by default if you turned on CRM Analytics after the Winter ’20 release. If you turned on CRM Analytics before the Winter ’20 release, you can manually enable Data Sync. When you enable the Data Sync and CRM Analytics Connections setting, CRM Analytics looks at the sfdcDigest nodes in your existing scheduled dataflows to see which Salesforce objects and fields you’re currently extracting. Using this information, CRM Analytics enables sync for each object to extract the data separately. Understanding exactly what happens when you enable Data Sync helps you identify other actions to consider to ensure that your sync runs successfully.