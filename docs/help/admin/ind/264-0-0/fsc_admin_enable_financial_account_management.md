---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46133a213cb639fc54e7ef98361e39ff20355ef3caa13e4fe94b63fd0a540bae
title: Enable Financial Account Management Standard Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_enable_financial_account_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_financial_account_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ed3e14eaf1fabe69320162c25d86288a61875d2928c5a8b5c904dc8009765fb
description: To use the Financial Account and related standard objects to model financial accounts and related information, enable the Financial Account Management Standard Objects setting.
products:
  - Financial Services
release: "264"
---
# Enable Financial Account Management Standard Objects

To use the Financial Account and related standard objects to model financial accounts and related information, enable the Financial Account Management Standard Objects setting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d310587e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d310587e69 ">To enable Financial Account Management Standard Objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d310587e69 ">
              <p>Industry Service Excellence OR Industry Sales
                Excellence</p>
              <p>AND</p>
              <p>OmniStudio
                User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial
                Services Cloud Extension OR FSC Foundation OR FSC Service OR FSC
                Sales</p>
            </td>

          </tr>
        </tbody>
      </table>

If you’re currently using objects from the Financial Services Cloud managed package, plan your metadata and data migration before you start using the standard Financial Account and its related objects.

1. From Setup, in the Quick Find box, enter Financial Account Settings, and then select **Financial Account Settings**.
2. Turn on Financial Account Management Standard Objects.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
    
    Important When the Financial Account Management Standard Objects setting is enabled and you have the Financial Services Cloud managed package installed, both standard objects and objects from the managed package are visible in your org. It's important to consistently use either the managed package objects or the standard objects, and avoid mixing both when setting up the financial account and its related features. [Use the API name mapping](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_managed_pkg_to_std_object_mapping.htm&type=5&language=en_US) between the managed package and standard objects to effectively use the objects without any confusion.