---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4049904a4148529150d81309b3effb7734f29f0f048cb9e2895d3b5864f57b16
title: Configure User Permissions for Warranty Claims Adjudication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_genai_warranty_claims_adjudication_configure_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_genai_warranty_claims_adjudication_configure_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f62448507fe85a9b1c78c58885bedffc2a7fdcf317c4b1d03bd0f88702105a5
description: Assign required user permission sets to administrative and employee users.
products:
  - Manufacturing
release: "264"
---
# Configure User Permissions for Warranty Claims Adjudication

Assign required user permission sets to administrative and employee users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
                with the Agentforce for Manufacturing add-on or included in Agentforce 1
                Manufacturing Edition.</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38564e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38564e69 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38564e69 ">Assign Permission Sets AND View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

Assign the permission set to employee users.

1. From Setup, in the Quick Find box, enter **Users**, and then select **Users**.
2. Select a user.
3. In the Permission Set Assignments related list, click **Edit Assignments**.
4. Under Available Permission Sets, select **Manufacturing Foundation User**, **Claims Management Foundation**, **Warranty Lifecycle Management Psl**, **Einstein Prompt Templates**, **Einstein for Manufacturing**, and **Agentforce (Default)**, and then click **Add**.
5. Save your changes.