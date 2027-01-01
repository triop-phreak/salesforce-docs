---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74e53474685a37aac4a6292ce965ca30c4c36d3bd86de5d3dd0462bc6df8cc2a
title: Configure Object Access for Warranty Parts Return
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_wpr_configure_object_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_wpr_configure_object_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 670ee822a399a3b37f9387a12d515baa9581be3fca1e6a67de4a41ba648095ea
description: Add the Is Recall Open field to the Asset page layout and grant users access to the Case and Asset fields that the Warranty Parts Return service process uses.
products:
  - Automotive
release: "264"
---
# Configure Object Access for Warranty Parts Return

Add the Is Recall Open field to the Asset page layout and grant users access to the Case and Asset fields that the Warranty Parts Return service process uses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d41649e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41649e73 ">To update field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41649e73 ">Manage Profiles and Permission Sets AND View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

Add the Is Recall Open field to the Asset page layout, and then grant field-level security to the Case and Asset fields that the service process uses.

1. From Setup, open **Object Manager**, and then select **Asset**.
2. Click **Page Layouts**, and then select **Asset Layout**.
3. In the Quick Find box, enter Is Recall Open.
4. Drag the **Is Recall Open** field to the **Information** section.
5. Save your changes.
6. Grant field-level security.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Select the profile for Warranty Parts Return users.
    3. In **Field-Level Security**, click **View** for the Case object.
    4. Click **Edit**.
    5. Select **Read Access** and **Edit Access** for the Asset and Case Source ID fields.
    6. Save your changes.
    7. For the Asset object, grant read and edit access to the Is Recall Open field.
        
        Make sure to provide the required read and edit access for other fields in the Case and Asset objects, as needed.