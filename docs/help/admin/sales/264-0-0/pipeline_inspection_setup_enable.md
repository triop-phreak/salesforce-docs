---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9fccdd6c3abc96444c2dc9a715323e47cb2d5e1c4b44d7c335587ff39d58a763
title: Turn On Pipeline Inspection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pipeline_inspection_setup_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_setup_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9fdb33086ea75ba11fd9f0b76fdbf51e334b1db02cc216e78b1f84677176d05
description: To get your sales teams started managing their pipelines, turn on and configure Pipeline Inspection.
products:
  - Sales Cloud
release: "264"
---
# Turn On Pipeline Inspection

To get your sales teams started managing their pipelines, turn on and configure Pipeline Inspection.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Pipeline Inspection.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19218e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19218e58 ">To turn on Pipeline Inspection:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19218e58 ">
              <p>Customize Application</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_important.png)

Important Starting in Summer ’25, data from Activity Metrics and Activity 360 Reporting isn’t available in Pipeline Inspection unless previously set up. This change affects the counts of activities by type in Activity Timeline and the Who’s Involved feature. If you’re already using Activity Metrics and Activity 360 Reporting data in Pipeline Inspection, you can continue to do so until these Einstein Activity Capture reporting tools are retired. See [Einstein Activity Capture Activity 360 Reporting, Activity Metrics, Activities Dashboard Upcoming Retirement](https://help.salesforce.com/s/articleView?id=004633781&type=1&language=en_US).

1. From Setup, in the Quick Find box, enter Pipeline Inspection, and then select **Pipeline Inspection Setup**.
2. Turn on Pipeline Inspection.
3. Verify that historical trending is enabled and configured for opportunities.
    
    The fields required for Pipeline Inspection features are trended by default, including the Next Step field.
4. Add the Pipeline Inspection button to the Opportunities list view.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_note.png)

Note When you turn on Pipeline Inspection, historical trending is turned on for opportunities if it’s not already on. If you use a custom field to summarize your metrics, set up that field in historical trending too.

After you turn on Pipeline Inspection, give your users access to it. See [Give Users Access to Pipeline Inspection](https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_assign_users.htm&release=264.0.0&type=5 "Give your sales team access to Pipeline Inspection by assigning the Pipeline Inspection User permission set. Users with the Standard User or System Administrator profile get access automatically.").

#### See Also

- [Considerations for Setting Up Pipeline Inspection](https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_considerations.htm&release=264.0.0&type=5 "Review important considerations before setting up and configuring Pipeline Inspection.")
- [Give Users Access to Pipeline Inspection](https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_assign_users.htm&release=264.0.0&type=5 "Give your sales team access to Pipeline Inspection by assigning the Pipeline Inspection User permission set. Users with the Standard User or System Administrator profile get access automatically.")
- [Set Up Historical Trend Reporting](https://help.salesforce.com/articleView?id=reports_historical_setup.htm&language=en_US)
- [Configure Deal Insights in Pipeline Inspection](https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_setup_deal_insights.htm&release=264.0.0&type=5 "Einstein Deal Insights gives sales reps predictions and recommendations from opportunities, calls, emails, and cases, right in the Pipeline Inspection view. Choose which insights to show in Pipeline Inspection to help sales reps move deals forward.")