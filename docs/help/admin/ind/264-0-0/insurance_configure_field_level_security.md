---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fcb2b9f371820ded8206038bc26677bcf0b9149012400750723c1cb3501c7f4
title: Configure Field-Level Security
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_field_level_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_field_level_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa3f577a5d52a112ccf604a440a63ba7d66057b502a2d6fa208fc3ff0e98ef50
description: Give your portal users access to the fields that they need for using the prebuilt insurance service processes on the Insurance Client Portal.
products:
  - Insurance
release: "264"
---
# Configure Field-Level Security

Give your portal users access to the fields that they need for using the prebuilt insurance service processes on the Insurance Client Portal.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>REQUIRED EDITIONS</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and <strong class="uicontrol">Unlimited</strong> editions where Financial Services Cloud license is enabled with FSC Insurance add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">
              <strong>USER PERMISSIONS NEEDED</strong>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To set field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, go to Object Manager.
2. Locate each object listed in this task, and click **Fields & Relationships**.
3. For each object and field, update the field-level security as shown in this table for the profiles that use the insurance service processes.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">OBJECT</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">FIELD</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">FIELD-LEVEL SECURITY</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" rowspan="2" style="vertical-align:top;">Case</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Account Name</td>

                <td class="slds-cell-wrap" rowspan="2" style="vertical-align:top;">For the profiles using the insurance service processes, select Visible and deselect Read Only.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Case Source</td>

              </tr>
            </tbody>
          </table>