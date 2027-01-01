---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 377746f0511a766405dd78dc6fded998246f90f5cb987e212660fe6505cc48fd
title: Enable Financial Account Management Standard Objects for Financial Plans and Goals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_financial_plans_goals_standard_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_financial_plans_goals_standard_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 829eb8c222b1b17094372812162bbac2eb91a7d554e034dc7103b3dfadce2112
description: To model financial accounts and related information by using the Financial Account and related standard objects, enable the financial account management standard objects setting.
products:
  - Financial Services
release: "264"
---
# Enable Financial Account Management Standard Objects for Financial Plans and Goals

To model financial accounts and related information by using the Financial Account and related standard objects, enable the financial account management standard objects setting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d257811e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d257811e74 ">To enable Financial Account Management Standard Objects for financial plans and
              goals:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d257811e74 ">
              <p dir="ltr">Financial Services Cloud Extensions OR FSC Sales</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Omnistudio User OR Omnistudio Admin permissions set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Financial Account Management, and then select **Financial Account Management Standard Objects**.
2. Turn on Financial Account Management Standard Objects.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
    
    Important When the Financial Account Management Standard Objects setting is enabled and you've installed the Financial Services Cloud managed package, both the standard console apps and the apps from the managed package are visible in your Salesforce org. It's important to consistently use either the Financial Services Cloud managed package console apps or the standard console apps, and avoid mixing the two. [Review the name comparison](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_console_apps_std.htm&language=en_US) between the managed package and standard console apps to effectively use the apps without any confusion.