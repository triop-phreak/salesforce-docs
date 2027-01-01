---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57b8a601fb9c847f7bc2a4013301949c7de47382586b3654e257b60548280e59
title: Add a Custom Action to a Page Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_quick_action_management_add_to_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management_add_to_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec7c248cccfc24f8a07f91ba39d6047b4d7e193ab954862e73ca3dea5da2a3c4
description: Add a Custom Action to a page layout to display it on a record page.
products:
  - Life Sciences
release: "264"
---
# Add a Custom Action to a Page Layout

Add a Custom Action to a page layout to display it on a record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d128923e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128923e66 ">To customize page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128923e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

Custom Actions that appear on record pages require a corresponding Standard Action in Salesforce. Match the standard action's name to the custom action's Quick Action field. Custom Actions on custom pages, such as the home page and Next Best Customer, don't require a standard action counterpart.

Your company performs two types of visits, each with different actions.

- **Record Type: Sales Call**. Assigned page layout: Sales Visit Layout. Actions: Last Visit, Next Best Customer, and Email.
- **Record Type: Discovery Visit**. Assigned page layout: Discovery Visit Layout. Actions: Capture Insight, a URL action linking to a digital brochure, and an Utterance action for post-visit notes.

1. From Setup, open **Object Manager** and select the object you want to add the action to.
2. Select **Buttons, Links, and Actions**, and then select **New Action**.
3. Set the **Action Type** and complete the required fields.
    
    Verify that the action's **Name** matches the **Quick Action** field on the Custom Action record. This links the page layout action to the Custom Action.
4. Save the action.
5. Open the object's **Page Layouts** and select the layout you want to update.
6. Drag the new action into the **Salesforce Mobile and Lightning Experience Actions** section.
    
    To customize which actions appear for specific record types, edit the assigned page layouts.
7. Save your changes.
8. Generate a new metadata cache.

#### See Also

- [Quick Actions](https://help.salesforce.com/s/articleView?id=platform.actions_overview.htm&language=en_US)