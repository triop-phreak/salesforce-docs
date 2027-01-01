---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 568f69a062ca1a2e56b9b034441b87d7bacc120fec6a26c40422f1562dfad4b6
title: Create a Request Insurance Proof Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_create_request_ins_proof_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_request_ins_proof_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 684c45c7421977cbec3b232ae02d0879bfbb4d7dc9a31047e68a09b4b090b871
description: To give your users quick access to the Request Insurance Proof Omniscript, create an action launcher deployment that uses the service process template. If you have an existing action launcher deployment, add the Request Insurance Proof Omniscript to it.
products:
  - Financial Services
release: "264"
---
# Create a Request Insurance Proof Action

To give your users quick access to the Request Insurance Proof Omniscript, create an action launcher deployment that uses the service process template. If you have an existing action launcher deployment, add the Request Insurance Proof Omniscript to it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110101e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110101e46 ">To set up the Request Insurance Proof service process:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110101e46 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Action Launcher**.
    
    If you can't see Action Launcher, you need the Industries Service Excellence permission set. Contact your Salesforce admin for help.
2. Click **New Deployment**.
3. Click **Next**.
4. Enter a label and an API name.
5. In Guidance to Show, select **Omniscripts**.
6. Click **Next**.
7. Move **Account** from the Available Objects list to the Selected Objects list.
    
    The selected objects determine the objects where you can show the action.
8. Click **Next**.
9. In Select actions to add, select the **Request Insurance Proof** action.
10. In Select Frequently Used Actions, select the Action API Name **/FSCIns/RequestInsuranceProof/Multi-Language** Omniscript.
    
    The Omniscript must be activated to see it in the list. If you created a unique Omniscript with a different name, select your customized Omniscript.
11. Save your changes.