---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccf37b4b76c703a73d6858fedd43c2f5278d680a8ade72e64484cea965aae426
title: Add Actions with Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_add_actions_with_page_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_add_actions_with_page_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b32e5f9702eb1564774f0c2c07535a5c850f49564b7c8b460ba37b1e5f039cf7
description: Use page layouts to add actions to the visit record page when Dynamic Actions aren't turned on.
products:
  - Life Sciences
release: "264"
---
# Add Actions with Page Layouts

Use page layouts to add actions to the visit record page when Dynamic Actions aren't turned on.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d257459e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d257459e66 ">To edit page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d257459e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

First, from the Admin Console, select **Mobile**, then select **Application Settings**. Verify that Dynamic Actions aren't turned on.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note When Dynamic Actions are turned off, actions come from the page layout. To filter actions by conditions, turn on Dynamic Actions and configure them on the Lightning Record Page. Turn on Dynamic Actions at any time without affecting this feature.

1. From the object management settings for the Visit object, go to **Page Layouts**.
2. Select the relevant page layout.
3. Select **Mobile & Lightning Actions** in the palette.
4. Drag the actions into the Salesforce Mobile and Lightning Experience Actions section.
    
    - Standard
    - Quick Actions
    - Unlock
    - Custom [GoTo Actions](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_goto_actions.htm&release=264.0.0&type=5 "GoTo actions take users from the Visit record page or list view to a specific section of Visit Engagement to complete tasks without scrolling.")
5. Save your changes.