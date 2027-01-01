---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bac75278d6c98a16706dd493e4c9add54bc485bd57aa2816d10e8f769a29ec49
title: Configure Territory Plan Statuses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_key_account_management_map_territory_plan_statuses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_key_account_management_map_territory_plan_statuses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97274d2d381930ba628585a305b4eeb63515afe570cc80f5fe985ac7f148fd36
description: Enable trigger handlers to seamlessly track records across the hierarchies by configuring status completion mappings for territory plans, action plans, and goals in your org.
products:
  - Life Sciences
release: "264"
---
# Configure Territory Plan Statuses

Enable trigger handlers to seamlessly track records across the hierarchies by configuring status completion mappings for territory plans, action plans, and goals in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d252795e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d252795e68 ">To map territory plan status values in the admin console:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d252795e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Make sure you create status values for Territory Business Plans.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Key Account Management**.
3. In the left navigation pane, select **KAM Settings**.
4. For Action Plan Completion Status, select **Completed**
5. For Goal Assignment Completion Status, select **Completed**.
6. For Territory Business Plan Completion Status, select the status that indicates that the plan is complete.
7. For Action Plan Default Status, select the initial status you want to assign to action plans when the action plans are created.
8. Save your changes.