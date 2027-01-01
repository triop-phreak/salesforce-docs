---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a07a0096e63c1a703b359200a537d08db892ecac79f32c6842ec633f2333059e
title: Create Party-Role Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_party_role_relationship_for_parent_company.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_party_role_relationship_for_parent_company.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24393a119080e7a36e70841edb4e65c65a65f70402fa02432e5526e40edfaa89
description: Create party-role relationships to define the role of each account in the org, such as parent-subsidiary or company-partner company.
products:
  - Net Zero
release: "264"
---
# Create Party-Role Relationships

Create party-role relationships to define the role of each account in the org, such as parent-subsidiary or company-partner company.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38231e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38231e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38231e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Party Role Relationships**.
2. Click **New**.
3. For role name, enter the primary role in the relationship, such as the parent company.
4. For related role name, enter the secondary role that’s in the relationship, such as a subsidiary or a wholly owned business unit.
5. For the relationship object name, select **Account Account Relationships**.
    
    Don’t select Inverse Role Relationship.
6. Save your changes.
7. Repeat these steps to add roles for your subsidiaries or business units.

You can now create an account hierarchy.