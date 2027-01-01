---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4facd91dbb077a6ba552af8905292e2ef50e1fb7c8ddadd413137efe0a97fb48
title: Add LinkedIn Sales Navigator Lightning Actions to Lead, Contact, and Account Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sc_linkedin_sales_navigator_setup_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sc_linkedin_sales_navigator_setup_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 107e1baa039d58507234d46a3de441002e5e47426acde5f03f907f59982d7895
description: When you turn on the native integration of LinkedIn Sales Navigator, Salesforce adds InMail and connection request actions to default page layouts. If you have any customized page layouts, manually add InMail and connection request actions to those layouts.
products:
  - Sales Cloud
release: "264"
---
# Add LinkedIn Sales Navigator Lightning Actions to Lead, Contact, and Account Page Layouts

When you turn on the native integration of LinkedIn Sales Navigator, Salesforce adds InMail and connection request actions to default page layouts. If you have any customized page layouts, manually add InMail and connection request actions to those layouts.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35622e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35622e73 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35622e73 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35622e73 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35622e73 ">

            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. Click the name of the object you want to edit, such as Lead, and click **Page Layouts**.
3. Click the name of the page layout you want to edit.
4. In the Lead Layout section, click **Buttons**.
5. From the button list, drag the Send Sales Navigator InMail and the Send Sales Navigator Connection Request buttons to the Standard Buttons section of the Lead Detail section.
6. Save your changes.