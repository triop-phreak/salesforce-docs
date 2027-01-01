---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47a90b4bce4073fb9d4a47f2e791aa945e47621812a32b7ae7623182d6b48122
title: Configure Field-Level Security for Complaint Intake Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_comp_mgmt_configure_field_level_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_comp_mgmt_configure_field_level_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6311f8e5c16eca22aa72a68d39783baa4a31e99dfb940da0547a38a618c3b14c
description: Give your customers access to the appropriate fields that they need for using the complaint intake process.
products:
  - Financial Services
release: "264"
---
# Configure Field-Level Security for Complaint Intake Service Process

Give your customers access to the appropriate fields that they need for using the complaint intake process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, and Unlimited Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d208352e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d208352e60 ">To set field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d208352e60 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, go to Object Manager.
2. In the Quick Find box, enter Case, and select **Case**.
3. Select **Fields & Relationships**.
4. Select **Case Source**, and click **Set Field-Level Security**.
5. Select Visible for the profiles using the complaint intake process.
6. Deselect Read-Only for the profiles using the complaint intake process.
7. Save your changes.
8. Complete these steps for Account Name and Financial Account fields on the Case object.