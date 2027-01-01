---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b81d88673c498aa59b35193f3f50a8f52a5fb376af2474bdaf6f626e59e56a8
title: Configure Data Retention for Presentation Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_intelligent_content_data_retention.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_data_retention.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95337da329e1b9c0e37973b4e7d47e3d9dbdbf233b40deb6dd55b7cb4474e9b4
description: When your sales reps deliver presentations to healthcare professionals, presentation click stream entry records capture page views and content engagement. Over time, these records accumulate and can consume org storage. Set a retention period and run or schedule a cleanup job to remove old records.
products:
  - Life Sciences
release: "264"
---
# Configure Data Retention for Presentation Metrics

When your sales reps deliver presentations to healthcare professionals, presentation click stream entry records capture page views and content engagement. Over time, these records accumulate and can consume org storage. Set a retention period and run or schedule a cleanup job to remove old records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d206285e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d206285e66 ">To configure data retention settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d206285e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important Always validate regulatory and data retention requirements before you delete records. Deleting records permanently can impact audit trails and historical reporting.

To archive interaction data before deleting it, [deploy the Life Sciences Data Kit](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_deploy_data_kit.htm&release=264.0.0&type=5 "Deploy Life Sciences Data Kit to access data streams, data lake objects, and data transforms built specifically for Life Sciences use cases.") and go to the Presentation Click Stream Entry data stream. Select **Store Deleted Records** to keep the data in Data Cloud after records are deleted from your org.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Intelligent Content**, and then select **Data Retention**.
3. Under Retention Policy, enter the number of months to keep presentation click stream entry records before they're deleted.
    
    The minimum retention period is 12 months.
4. Under Interaction Data Cleanup, run or schedule a job to delete old presentation click stream entry records.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d206285e139-option" id="d206285e143">Run Now</th><td style="vertical-align:top;" headers="d206285e139-desc d206285e143">Queue a job to delete records older than the retention period. You can't recover deleted records.</td></tr><tr class=""><th style="vertical-align:top;" headers="d206285e139-option" id="d206285e152">Schedule</th><td style="vertical-align:top;" headers="d206285e139-desc d206285e152">Select how often the cleanup job runs: daily, weekly, or monthly.</td></tr></tbody></table>
5. Save your changes.

#### See Also

- [Presentation Metrics](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_metrics.htm&release=264.0.0&type=5 "When sales reps deliver presentations, metrics are tracked during the interaction so that you can get detailed insights into usage and performance. Engagement data is captured in presentation click stream entry records. To analyze engagement and improve presentation strategy, build custom reports and dashboards by using presentation click stream entry data.")