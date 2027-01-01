---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 755b17a4cfff9856c81d8f02ebe2535648a833ae3d55748814a6e3c58effcaef
title: Create a Document Playbook Sharing Rule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_docplaybook_sharing_rule.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_sharing_rule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c170b3385e46e377923796ead07ca961362169064583ff488734a36147896015
description: Only the owner can access a document playbook’s records. To give other users access to a playbook, create sharing rules to provide the appropriate access.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create a Document Playbook Sharing Rule

Only the owner can access a document playbook’s records. To give other users access to a playbook, create sharing rules to provide the appropriate access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23867e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23867e69 ">To create Document Playbook sharing rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23867e69 ">Document Playbook Designer</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
2. From Manage sharing settings for, select **Document Playbook**.
3. In the Document Playbook Sharing Rules related list, click **New**.
4. Enter a label and rule name.
    
    For example, DocumentPlaybookSharingRule.
5. For Owned by Member of, select **All Internal Users**.
6. Select who to share with, such as All Internal Users.
7. Select an access level.
    
    | User Type | Access Level |
    | --- | --- |
    | Document Playbook Users | Read Only |
    | Document Playbook Designers who maintain playbooks that other designers create | Read/Write |
8. Save the rule.
9. Repeat these steps for Document Playbook Assignment to share these child records beyond the playbook owner.