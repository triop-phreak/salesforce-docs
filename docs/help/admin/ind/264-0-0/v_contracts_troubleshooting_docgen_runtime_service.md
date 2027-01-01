---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd79afd9c3d0c77c07b12ef2a83cc94a14a0832e99dd9c7e71b190c13d9a01a1
title: Why Can’t I Access the Industry DocGen Runtime Service?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_troubleshooting_docgen_runtime_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_troubleshooting_docgen_runtime_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 031f6226074a99d61612c7692a76b1db27469e13934bceb273373c615726be4c
description: An error appears during document generation if you don’t have access to the Industry DocGen Runtime Service. This issue occurs when the required managed package license for Industry Document Generation isn’t assigned. When you assign the managed package license, Salesforce grants the required permissions automatically, and no additional permission sets are required for document generation.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Why Can’t I Access the Industry DocGen Runtime Service?

An error appears during document generation if you don’t have access to the Industry DocGen Runtime Service. This issue occurs when the required managed package license for Industry Document Generation isn’t assigned. When you assign the managed package license, Salesforce grants the required permissions automatically, and no additional permission sets are required for document generation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47915e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47915e72 ">To add users to manage licenses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47915e72 ">
              <p>ContractMgmtInd HINS Admin User</p>
              <p>OR</p>
              <p style="margin-bottom:0;">ContractMgmtInd CME Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

**OmniScript Document Generation Error:** You don't have permission to access Industry DocGen Runtime Service. Contact your administrator.

**Resolution**: Make sure that you’re added to the appropriate managed package license. After the license is assigned, you can generate documents without encountering this error.

To add a user to a managed package license.

1. From Setup, enter Installed Packages in the Quick Find box, and then select **Installed Packages**.
2. Locate the required managed package, and click **Manage Licenses**.
3. On the Manage Licenses page, click **Add Users**.
4. Select the users who require access to document generation.
5. Click **Add**.
    
    If you have the managed package license and the error persists, try again document generation after the license assignment completes.