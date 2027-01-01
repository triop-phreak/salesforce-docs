---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5f32be9f41000fd8db8c5ec7c0d4e55404d544cb057c5596fcb7471c9be7a11
title: Add Budget Components and Fields to the Application Form Page Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_add_grantmaking_to_application_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_add_grantmaking_to_application_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b46dafd57a94feab36bd15b964b075f28c30cfb477a7b364402ba03af5dd0328
description: Show the Budget component and the Funding Opportunity field on application form record pages.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Add Budget Components and Fields to the Application Form Page Layout

Show the Budget component and the Funding Opportunity field on application form record pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6953e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e70 ">To create and edit Lightning pages in the Lightning App Builder in
              Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e70 ">
              <p>View Setup and Configuration system permission </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize
                Application system permission</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e70 ">To customize page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e70 ">Customize Application system permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e70 ">To access Grantmaking components and fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e70 ">Grantmaking Manager permission set</td>

          </tr>
        </tbody>
      </table>

You can use the Application Form object or the Individual Application object to track applications, however, Individual Application won’t receive future platform enhancements.

1. Create a Lightning record page or update an existing page for Application Form.
2. Drag the **Budget** component onto the page.
    1. Select **Budget Planning** as the budget state.
    2. To hide the Submit button for this budget state, select **Hide the Submit Budget button**.
3. Save your changes and, if needed, activate the page for your users.
4. From the object management settings for Application Form, go to Page Layouts.
5. Select your page layout.
6. Drag **Funding Opportunity** and **Budget** from the panel to the layout.
7. Save your changes.

#### See Also

- [Create and Edit Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layoutcreate.htm&type=5&language=en_US)
- [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US)
- [Considerations for Grantmaking Automation](https://help.salesforce.com/s/articleView?id=ind.grmk_considerations_for_automation.htm&release=264.0.0&type=5 "Learn about Grantmaking details, such as the API name for the budget component and budget states, to use when configuring Flow Builder or Omnistudio automation.")