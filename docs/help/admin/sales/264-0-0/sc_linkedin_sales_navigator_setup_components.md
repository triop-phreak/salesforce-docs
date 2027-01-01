---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a746d937105762ad59f2f037ec95911fb627770c16f472114e934342670c648b
title: Add LinkedIn Sales Navigator Components to Lead, Contact, and Account Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sc_linkedin_sales_navigator_setup_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sc_linkedin_sales_navigator_setup_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be12fcfd259086662963ec4f64330ea7e7b3c3e165f5d86e389dfb58d6095ae9
description: To let sales users see LinkedIn profiles on lead, contact, opportunity, and account pages, add the LinkedIn Sales Navigator components to Lightning pages.
products:
  - Sales Cloud
release: "264"
---
# Add LinkedIn Sales Navigator Components to Lead, Contact, and Account Page Layouts

To let sales users see LinkedIn profiles on lead, contact, opportunity, and account pages, add the LinkedIn Sales Navigator components to Lightning pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

This feature is available to users with a Sales Navigator Team or Enterprise license from LinkedIn.

This article is about the native LinkedIn Sales Navigator integration in Salesforce. For information about the AppExchange version of Sales Navigator from LinkedIn, see [Sales Navigator Help at LinkedIn](https://www.linkedin.com/help/sales-navigator).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61596e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61596e73 ">To edit and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61596e73 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61596e73 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61596e73 ">

            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, enter Lightning App Builder in the search box, and then click **Lightning App Builder**.
2. Find the Lightning page you want to update and click **Edit**.
3. Drag the appropriate Sales Navigator component onto the page layout.
    - For lead, contact, opportunity, and person account pages, you can add the Sales Navigator: Member Profile (Native) component to the page layout.
    - For opportunity and business account pages, you can add the Sales Navigator: Company Profile (Native) component to the page layout.
4. Save your changes. Repeat the process for each Lightning page you want to customize.