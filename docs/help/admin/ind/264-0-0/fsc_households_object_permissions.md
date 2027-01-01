---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f1300f0b52613c5034c4b13d5ee2ab7d0704bdf65e009622fe4dd1c23b0e355
title: Assign Object Permissions for Households
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_households_object_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_households_object_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ced3fd488caa1f696e701b2bf232da009d3e115c301531ab3c826bddee4cdaa
description: To set up and configure Households in your Salesforce org, assign the required object permissions.
products:
  - Financial Services
release: "264"
---
# Assign Object Permissions for Households

To set up and configure Households in your Salesforce org, assign the required object permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d300607e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d300607e68 ">To assign object permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d300607e68 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Click the profile that you plan to edit.
3. Click **Edit**.
4. Under Standard Object Permissions, locate these objects and assign permissions according to the profiles.
    
    Wealth advisors typically create and manage households. Ensure that you assign the necessary object permissions to the profiles associated with these user personas.
    
       
    | Profile | Task | Object | Permissions |
    | --- | --- | --- | --- |
    | Wealth Advisor | Creates and manages client households by using the Standard data model. | Account, Contact, Party Relationship Group, Account Contact Relationship | Read, Create, and Edit |
    | Wealth Advisor | Creates and manages client households by using the Managed Package data model. | Account, Contact, Account Contact Relationship | Read, Create, and Edit |