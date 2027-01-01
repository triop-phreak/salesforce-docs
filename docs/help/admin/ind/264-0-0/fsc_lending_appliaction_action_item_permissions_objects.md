---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53f3a9bc770b4930ee11165a4f943261043e7fcb4c044763caf47aed9a06bfa0
title: Update Object Permissions for Application Action Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_appliaction_action_item_permissions_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_appliaction_action_item_permissions_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45b965558d70bf4a9ea5373312566b69b7594f744d8f6e3155a5cf0bf24bc401
description: Enable object permissions. For each object, update the field access to suit your use case.
products:
  - Financial Services
release: "264"
---
# Update Object Permissions for Application Action Items

Enable object permissions. For each object, update the field access to suit your use case.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55096e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55096e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55096e69 ">
              <p style="margin-bottom:0;">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55096e69 ">To configure Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55096e69 ">Configure Compliant Data Sharing</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55096e69 ">To run Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55096e69 ">Use Compliant Data Sharing</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55096e69 ">To run Salesforce Flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55096e69 ">Run Flows General User Permission</td>

          </tr>
        </tbody>
      </table>

1. Update the object permissions.
    1. In Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Click a profile, and then click **Edit**.
    3. In Standard Object Permissions, update the object permissions using the details in the table.
    4. Then save your changes.
2. Update the field access.
    
    1. In Setup, click **Object Manager**.
    2. Select **Account**, and then click **Fields & Relationships**.
    3. Click a field.
    4. Click **Set Field-Level Security**.
    5. Select **Visible** for profiles that need access to application action items.
    6. Save your changes.
    7. Similarly, update the access for fields on Application Form, Application Form Product, Applicant, Application Action Item, Application Form Participant, and Application Form Proposal.
    
     
    | Object Label | Permission |
    | --- | --- |
    | Account | Read |
    | Application Form | Read |
    | Application Form Product | Read, Edit |
    | Applicant | Read |
    | Application Action Item | Read, Create, Edit |
    | Application Form Participant | Read, Create, Edit |
    | Application Form Product Proposal | Read, Edit |

#### See Also

- [_Salesforce Help_: Object Permissions](https://help.salesforce.com/s/articleView?id=platform.users_profiles_object_perms.htm&type=5&language=en_US)