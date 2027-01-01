---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3367e20d6be713c42f584009d5510cb3486237c0add600d1cfec617104efd837
title: Configure Object Access for Warranty Parts Return
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_wpr_configure_object_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_wpr_configure_object_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77ba99c1ee17a3ef55111f71665fd7b723fadcb5d1d9d16cc4282613ed3e91fe
description: Grant users access to the Case and Asset fields that the Warranty Parts Return service process uses.
products:
  - Manufacturing
release: "264"
---
# Configure Object Access for Warranty Parts Return

Grant users access to the Case and Asset fields that the Warranty Parts Return service process uses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21079e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21079e80 ">To update field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21079e80 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Select the profile for Warranty Parts Return users.
3. In **Field-Level Security**, click **View** for the Case object.
4. Click **Edit**.
5. Select **Read Access** and **Edit Access** for the **Asset** and **Case Source** fields.
6. Save your changes.
7. For the Asset object, grant **Read Access** to the **Is Recall Open** field.
    
    The Warranty Parts Return OmniScript's asset picker displays this field for each asset, so users need visibility into it to select an asset and complete the process. Make sure to provide the required read and edit access for other fields in the Case and Asset objects, as needed.