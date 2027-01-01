---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f852bf0c9dc779817ee739115a542f9372066dd2c78a6a244466b40550f94788
title: Create a GoTo Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_create_goto_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_create_goto_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f432daa93ea63f9cff72bd40af8194f9cc1bba920b43c9a8697462855dea2338
description: Create a GoTo action to navigate from the Visit record page or list view to a specific section of Visit Engagement.
products:
  - Life Sciences
release: "264"
---
# Create a GoTo Action

Create a GoTo action to navigate from the Visit record page or list view to a specific section of Visit Engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d207319e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d207319e66 ">To create GoTo actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d207319e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Life Sciences Commercial**, select **Admin Console**, click **Quick and Custom Action Administration**, click **Custom Actions**, and click **New**.
2. Enter the action details.
    
     
    | Field | Value |
    | --- | --- |
    | Label | Sample Request |
    | Name | Sample\_Request |
    | Entity Object | SObject |
    | Action Type | App |
    | Target Type | Internal |
    | Action Target | GoTo |
    | Target Parameters | The object name of the section to scroll to, for example, `ProviderVisitRqstSample` |
    | Entity Name | Visit |
    
    Make sure that the **Name** field matches the **Quick Action** field value.
3. Save the Custom Action.
4. From Setup, open **Object Manager**, select **Visit**, click **Buttons, Links, and Actions**, and click **New Action**.
5. Set the **Action Type** to **Lightning Component**, enter a label and name, and save.
    
    Make sure that the **Name** field matches the **Quick Action** field on the Custom Action record.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note The app ignores the selected Lightning component for GoTo actions. Select any available component.
6. Open the Visit page layout and drag the new action into the **Salesforce Mobile and Lightning Experience Actions** section.
7. Generate a new metadata cache and verify that the action appears in the Visit list view and record page.
    
    If the action doesn't appear, check the Dynamic Actions setting in Admin Console, click **Mobile**, and click **Application Settings**. When you turn on Dynamic Actions, the Life Sciences Cloud mobile app only loads actions configured in the Visit Lightning Record Page. When you turn it off, the app only loads actions configured in page layouts.

#### See Also

- [GoTo Actions](https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management_goto_actions.htm&release=264.0.0&type=5 "GoTo actions take users from a visit record page or list view to a specific section of Visit Engagement to complete tasks without scrolling.")