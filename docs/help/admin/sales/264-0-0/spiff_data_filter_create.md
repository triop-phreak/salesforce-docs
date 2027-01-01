---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a23d994f79434945aeeee03d195e3969279daf878c9b44b5fc3b3865942c14a
title: Create a Data Filter in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_data_filter_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_data_filter_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6391ee22a6792f1ed7d1b264a5a5113033d857885972a041d57ab21a62330fdf
description: Create data filters in Salesforce Spiff without writing any code.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Create a Data Filter in Salesforce Spiff

Create data filters in Salesforce Spiff without writing any code.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65026e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65026e77 ">To create a data filter:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65026e77 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with this permission turned on.</p>
              <p style="margin-bottom:0;">Designer Configuration: Manage</p>
            </td>

          </tr>
        </tbody>
      </table>

Create a filter using Syntax, Simple Guided, or Nested Guided mode, depending on your preference. We recommend the Nested Guided mode when you have `AND` or `OR` statements.

1. In Designer, navigate to Filters under Data.
2. Hover over the name of the object that contains the data you want to filter, click the three dots, and select **New Filter**.
    
    The new filter appears in the Filters list and the Filter panel opens.
    
    ![Filter panel for a new data filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_data_filters_filter_panel.png)
3. Replace the default name (1) with a meaningiful name.
4. Specify the criteria for your filter (2).
5. To save your changes, click the blue check mark (3).

If you apply a filter in a datasheet, edit the filter from the right panel of the datasheet. Changes you make to a filter in a datasheet apply everywhere the filter is used and appear in the Filters view under Data.

To delete an unused data filter, right-click the filter in the navigation tree and select **Delete Filter**. Delete a filter only when you're sure that commission rules aren't referencing it.