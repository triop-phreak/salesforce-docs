---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32845bd752f51210863d0c55c74a54f337a58564a86f232a70ad80311246632f
title: Assign Document Playbook Licenses and Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_docplaybook_assign_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_assign_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 802f49365093bc533eae86ea6000b83ad63086d1fbd59684d5a61f22469e282e
description: Assign the permission set license and permission sets that match each user persona. Designers create and manage playbooks. Contract authors consult playbook guidance during risk analysis.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Assign Document Playbook Licenses and Permission Sets

Assign the permission set license and permission sets that match each user persona. Designers create and manage playbooks. Contract authors consult playbook guidance during risk analysis.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25340e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25340e69 ">To assign licenses and permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25340e69 ">CLM Admin User</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Open the user whom you want to assign the permissions.
3. In the Permission Set License Assignments related list, click **Edit Assignments** and select **Document Playbook**.
4. Save your changes.
5. In the Permission Set Assignments related list, click **Edit Assignments** and add the permission sets for each user persona.
    
    | Persona | Permission Sets |
    | --- | --- |
    | Salesforce admin who creates Document Playbook users | Data Cloud Architect, CLM Admin User, Contracts AI User, and Document Playbook Designer |
    | Playbook designer who creates, activates, archives, or deletes playbooks and assignments | Data Cloud Architect, CLM Runtime User, Contracts AI User, and Document Playbook Designer |
    | Playbook user who only reads playbook content during risk analysis | CLM Runtime User, Contracts AI User, and Document Playbook User |
6. Save your changes.
    
    After you add these permissions, the Document Playbook Settings page appears in Setup.

Complete [Turn On Document Playbook Management](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_turn_on.htm&release=264.0.0&type=5 "When you turn on Document Playbook, playbook content is stored and indexed in Data 360 (formerly Data Cloud), so risk analysis can retrieve the most relevant guidance for the record type of the contract under review. Document Playbook requires a Data 360 license.").