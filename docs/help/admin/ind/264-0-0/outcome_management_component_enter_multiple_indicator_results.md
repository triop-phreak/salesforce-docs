---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba90bb89a25efc2441b1a42693947ef6e077094f198986436139762fd94ea2a9
title: Manage the Component to Enter Multiple Indicator Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/outcome_management_component_enter_multiple_indicator_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.outcome_management_component_enter_multiple_indicator_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 341b8d7f8b311030127934e7ec95726253dd60f9113393ecbc1478e6d1977da6
description: Give your users a spreadsheet-like experience to enter multiple indicator results on a single screen. Add the Create Indicator Results component to Lightning record pages and in Experience Cloud. Then, customize the columns for the grid to optimize your users’ workflow for entering results. Consider adding this component to Program and Outcome record pages as well as other record pages where users enter results.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Manage the Component to Enter Multiple Indicator Results

Give your users a spreadsheet-like experience to enter multiple indicator results on a single screen. Add the Create Indicator Results component to Lightning record pages and in Experience Cloud. Then, customize the columns for the grid to optimize your users’ workflow for entering results. Consider adding this component to Program and Outcome record pages as well as other record pages where users enter results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Energy and Utilities Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.outcome_management_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Outcome Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3456e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3456e61 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3456e61 ">Customize Application system permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3456e61 ">To configure Outcome Management objects in Experience Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3456e61 ">
              <p>Outcome Management permission set OR Manage Outcomes system permission</p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ind.outcome_management_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Outcome Management. Then learn about how your product handles permissions and how to assign them."> Learn more
                  about these permissions.</a></p>
              <p>OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Manager permission set OR
                Manage Environmental, Social, and Governance Programs system permission</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Edit the page where you want to add the Create Indicator Result component. This component is available on a limited group of objects. If you don’t see the component in Lightning App Builder, it’s not available for that object.
2. Add the Create Indicator Result component to the page.
3. Customize the columns in the grid.
    
    You can’t add columns for address, formula, autonumber, rollup summary, and external lookup fields.
    
    1. In Lightning App Builder, use Column Configuration to add, remove, or rearrange the columns. Adjust details of columns including making a field required or set default values. If you set default values for the object, you see that value in the grid, but you can override that default value in the grid.
    2. In Experience Cloud, enter the API names of the fields you want to include in **Fields**.

#### See Also

- [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&language=en_US)
- [Edit Pages and Components in Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_builder_edit_pages.htm&language=en_US)