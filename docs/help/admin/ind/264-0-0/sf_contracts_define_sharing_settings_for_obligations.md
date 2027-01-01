---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 440b45076b5a21261eb24ef24230677ad206539cc1714653563d765e6bcd62d5
title: Define Sharing Settings for Obligations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_define_sharing_settings_for_obligations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_define_sharing_settings_for_obligations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af20ec0d2b4a6a5e0e23ed91d4e4392711871763c23cd445aa7c9e5d9af4f896
description: To make the obligation records created by your obligation manager accessible to all users within an org, system admins must define the sharing settings.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Define Sharing Settings for Obligations

To make the obligation records created by your obligation manager accessible to all users within an org, system admins must define the sharing settings.

The CLM admin can control data access at multiple levels. For example, you can control the access that your users have to objects with object permissions. Within objects, you can control user access to fields by using field-level security. To control access to data at the record level, use sharing settings and restriction rules.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">USER PERMISSIONS NEEDED</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">To define sharing settings for obligations:</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">CLM Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter sharing, and click **Sharing Settings**.
2. Click **Edit**.
3. Provide access to your obligations:
    
    The default internal access is set to **Public Read Only**, and external access is set to Private. You can define your own sharing settings.
    
    - Default internal access: Public Read Only
    - Default External Access (If needed): Private
4. Save your changes.