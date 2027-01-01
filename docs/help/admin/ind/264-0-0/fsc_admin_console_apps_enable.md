---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55dde6621f8bb1cfcbcd258cce508b8aa8da9fc9d54d49f807e55c08d8e68c98
title: Enable Financial Account Management Standard Objects for Console Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_console_apps_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_console_apps_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a94aca4f184b23147116730ec28f2bfa780aa7536cd18144cf3d8a87fa2a07f5
description: To access and use the standard console apps for retail banking, commercial banking, and wealth management, enable the Financial Account Management Standard Objects setting.
products:
  - Financial Services
release: "264"
---
# Enable Financial Account Management Standard Objects for Console Apps

To access and use the standard console apps for retail banking, commercial banking, and wealth management, enable the Financial Account Management Standard Objects setting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>,&nbsp;<strong>Enterprise</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d300068e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d300068e69 ">To enable Financial Account Management Standard Objects in the retail banking console
              app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d300068e69 ">
              <p>Industry Service
                Excellence</p>
              <p>AND</p>
              <p>OmniStudio
                Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial
                Services Cloud Extension OR FSC Foundation OR FSC Service</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d300068e69 ">To enable Financial Account Management Standard Objects in the commercial banking and
              wealth management console apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d300068e69 ">
              <p>Industry Sales Excellence</p>
              <p>AND</p>
              <p>OmniStudio
                Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial
                Services Cloud Extension OR FSC Foundation OR FSC Sales</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Financial Account Management, and then select **Financial Account Management Standard Objects**.
2. Turn on Financial Account Management Standard Objects.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
    
    Important When the Financial Account Management Standard Objects setting is enabled and you have the Financial Services Cloud managed package installed, both the standard console apps and the apps from the managed package are visible in your org. It's important to consistently use either the Financial Services Cloud managed package console apps or the standard console apps, and avoid mixing both. [Review the name comparison](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_console_apps_std.htm&language=en_US) between the managed package and standard console apps to effectively use the apps without any confusion.