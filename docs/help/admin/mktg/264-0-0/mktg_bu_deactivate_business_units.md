---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49af08c7e1c4fff3c352ba9d1ea1ffbd21b2880a5edece0ab62255daa4d55934
title: Deactivate a Business Unit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_bu_deactivate_business_units.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_bu_deactivate_business_units.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4953f87c14c7e997b6e39f274152a923a659f5242c57e8698f45f7786a8e6bec
description: If you are sure that you no longer need a business unit, you can deactivate it. Deactivating a business unit is permanent and can't be undone. After deactivation, business unit members lose access to the related data space and workspaces unless they have direct access through permissions. Also, the data space that’s related to the business unit can't be used by any other business unit in the future.
products:
  - Marketing
release: "264"
---
# Deactivate a Business Unit

If you are sure that you no longer need a business unit, you can deactivate it. Deactivating a business unit is permanent and can't be undone. After deactivation, business unit members lose access to the related data space and workspaces unless they have direct access through permissions. Also, the data space that’s related to the business unit can't be used by any other business unit in the future.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d45656e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45656e66 ">To deactivate a business unit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45656e66 ">Marketing Cloud Admin permission set</td>

          </tr>
        </tbody>
      </table>

Before you begin, complete these prerequisites:

- Deactivate all active flows related to the campaigns in the business unit.
- Uninstall Marketing Performance Intelligence for the business unit.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_important.png)

Important You can't deactivate the last remaining business unit in an org. Your org must have at least one active business unit.

When a business unit is deactivated, the following restrictions apply to its specific assets and users:

- You can edit the segments in an inactive business unit, but the flows that use these segments can't be activated.
- You can still copy content from an inactive business unit’s workspace and post it to common assets.
- You can remove business unit members from an inactive business unit, but you can't add any new members.
- You can’t use the campaign briefs from an inactive business unit in new campaigns.
- You can’t view the marketing performance dashboards for an inactive business unit.
- Existing DLO filters aren't removed from an inactive business unit, but you can't add new filters.
- You can’t add new channels to an inactive business unit, but you can unassign existing ones.
- All Agentforce and Generative AI capabilities are disabled in an inactive business unit.
- An inactive business unit is no longer available for selection during campaign creation and marketing performance filtering.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_important.png)

Important You can't deactivate the last remaining business unit in an org. Your org must have at least one active business unit.

1. From Setup, in the Quick Find box, enter Business Units and select it.
2. From the Business Units page, select the business unit you want to deactivate.
3. Click the dropdown next to **Add Users** and select **Deactivate Business Unit**.
4. Review the impact of deactivating the business unit, and then click **Next**.
5. Complete the required prerequisites and click **Next**.
    
    Use the **Refresh** button to update the status of each prerequisite after completing it.
6. On the confirmation screen, review the deactivation details.
7. If required, select the checkbox to email all members of this business unit about the deactivation.
8. Click **Deactivate**.

After deactivation, the business unit is marked as inactive and can’t be reactivated. To view inactive business units on the Business Units list page, click **Show All Business Units**.