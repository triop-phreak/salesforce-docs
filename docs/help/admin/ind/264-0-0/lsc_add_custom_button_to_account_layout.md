---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42e0f9186a2842380e74f34486f025b8887d939f672de38ea122bd450ff1755f
title: Add the Custom Button to Account Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_add_custom_button_to_account_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_add_custom_button_to_account_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68fada344b923e0ec324de9f53e2b03e2037bb3062ca9e9e8f93e4803251a590
description: To make the custom button accessible to users from a related list, add it to the account page layout.
products:
  - Life Sciences
release: "264"
---
# Add the Custom Button to Account Layout

To make the custom button accessible to users from a related list, add it to the account page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d153797e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153797e68 ">To customize buttons on page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153797e68 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, find and select **Object Manager**.
2. Search for and select the object you want to edit. The related list is shown on this object’s record page.
3. Select Page Layouts, and then select the page layout you want to edit.
4. From the palette, select **Related Lists**.
5. Drag the related list you want to edit from the palette to the layout.
6. In the layout, click ![edit layout](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_tool.png) to edit the related list.
7. From the related list properties, click ![expand section](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/atm_field_optipnality_icon.png) to expand the Buttons section.
8. Move the custom button from the Available Buttons list to the Selected Buttons list.
9. Click **OK**.
10. Save your changes to the layout.