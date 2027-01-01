---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b630374511fe8606353c8c2af8fe92015facfdfeb8ae92fe8d709d5fe2a2c82
title: Add the Budget Component to the Budget Page Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_add_budget_component_to_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_add_budget_component_to_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d80cc136b603c106dba2b523adab8a696c41f3dc5030dbb5915f22c6b8b4da57
description: Help Grantmaking users enter budget category values quickly by adding the Budget component to the budget page layout.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Add the Budget Component to the Budget Page Layout

Help Grantmaking users enter budget category values quickly by adding the Budget component to the budget page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3210e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3210e67 ">To create and edit Lightning pages in the Lightning App Builder in Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3210e67 ">
              <p>View Setup and Configuration system permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application
                system permission</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3210e67 ">To customize page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3210e67 ">Customize Application system permission</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-grantmaking-264-0-0-production-enus/5747f19d-6c0a-4220-83be-54ee1f5a22ff/images/icon_note.png)

Note The Budget component isn't available on mobile devices due to limited screen size.

1. Create a Lightning record page or update an existing page for budgets. Learn more in [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US).
2. Drag the **Budget** component to the page.
    1. In Budget State, select **Budget Planning**.
    2. To hide the Submit button for this budget state, select **Hide the Submit Budget button**.
3. Save your changes and, if necessary, activate the page for your users.

#### See Also

- [Considerations for Grantmaking Automation](https://help.salesforce.com/s/articleView?id=ind.grmk_considerations_for_automation.htm&release=264.0.0&type=5 "Learn about Grantmaking details, such as the API name for the budget component and budget states, to use when configuring Flow Builder or Omnistudio automation.")