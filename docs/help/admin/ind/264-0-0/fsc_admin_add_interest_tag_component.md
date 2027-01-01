---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a7a5c967325f06b7b2b9dd00debb152170f9f937e53b11672a770fc80dbd36b
title: Add the Interest Tags Component to Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_add_interest_tag_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_add_interest_tag_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0499b5fd5dcacde16e8d15bda49925cedd215a4b6c842826b98e1ffd79a25689
description: Add the Interest Tags component to Lightning record pages so that your users can search for and assign interest tags to client records.
products:
  - Manufacturing
release: "264"
---
# Add the Interest Tags Component to Record Pages

Add the Interest Tags component to Lightning record pages so that your users can search for and assign interest tags to client records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_assign_interest_tags_permissions_to_users.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and required permissions for Interest Tags.">View product and edition availability</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1400e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1400e62 ">To edit Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1400e62 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Lightning App Builder, on the record page that you're editing, drag **Interest Tags** from the Components panel to the Lightning page canvas and position it where you want it to appear.
2. In the properties panel:
    1. Enter a title.
    2. To let users search for interest tags, select **Show Search**.
    3. Enter the maximum number of tag categories to display in the component.
        
        Users can expand the list to see more.
    4. Enter the maximum number of interest tags to display in the component.
        
        Users can expand the list to see more.
        
        ![Interest Tags Component Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-interest_tags-264-0-0-production-enus/16e70638-7136-4baf-b40c-7b80d28c30d5/interest_tags/images/fsc_admin_lightning_experience_page_interest_tag_setup.PNG)
    5. Save your changes. If your page is new, activate it.

#### See Also

- [_Lightning App Builder:_ Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.visual_app_builder/lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US)