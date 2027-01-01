---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94eb018aeafc0ffe3a1a26c2dedb6a47b094079a3011b75f1f7d56183b580809
title: Add Actions with Dynamic Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_add_actions_with_dynamic_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_add_actions_with_dynamic_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28e886961be1f3e45b77bb1a5730d3518ab015b225dc34e024e4730ff0e5dcc3
description: Use Dynamic Actions to add actions to the Visit record page so users see only the actions that are relevant to the current visit status and device.
products:
  - Life Sciences
release: "264"
---
# Add Actions with Dynamic Actions

Use Dynamic Actions to add actions to the Visit record page so users see only the actions that are relevant to the current visit status and device.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24504e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24504e66 ">To edit Lightning Record Pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24504e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. Verify that dynamic actions are on. From the Admin Console, select **Mobile**, then select **Application Settings**, and verify that **Enable Dynamic Actions** is selected.
2. In Setup, find and select **Object Manager**.
3. Click **Visit**, and then go to the Lightning record pages section and select the Visit Record Page.
4. Click **Edit**.
5. Drag the Highlights Panel component or Action Bar to the page.
6. Click **Add Action**, search for the actions you want to add, and add them to the bar.
7. Configure Unlock Visibility.
    1. Select the Unlock action.
    2. In Set Component Visibility, add a filter to make sure that the action only appears for submitted parent visits: Status Equal 'Completed' AND Parent Visit Equal 'Empty'
8. Configure GoTo Custom Actions visibility. See [Hide GoTo Actions](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_hide_goto.htm&release=264.0.0&type=5 "Visibility filters for GoTo actions prevent them from appearing in the wrong context, such as on completed visits or the desktop site, keeping the action wheel relevant to active mobile visits.").
9. Click **Save**, and then click **Activation** to activate the page.

#### See Also

- [Configure Visit Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_configure_visit_settings.htm&release=264.0.0&type=5 "To customize the visit user experience at the org, user profile, or individual user level, configure the visit settings in the Admin Console.")
- [Define Messages and Objectives for Product Detailing](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_define_messages_objectives.htm&release=264.0.0&type=5 "Drive effective product strategies and detailing efforts with product messages and objectives. Messages and objectives are implemented together as product guidance, and help drive key points of emphasis and product activities aligned with broader business goals.")
- [Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layout.htm&language=en_US)
- [Rename Object, Tab, and Field Labels](https://help.salesforce.com/s/articleView?id=platform.customize_rename.htm&language=en_US)