---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 190bcb5319d37f52d91d4412380db5b7f921cc164d756e38edacc7247859a68c
title: Verify Read Access to Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_arc_verify_read_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_verify_read_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87ae195f67a8be3621af565fb9422937318a15996d7c848feee564ea63b5d5c1
description: To view an ARC graph, users must have read access to the fields on the Contact, Account, Reciprocal Role, Account-Contact Relationship, Account-Account Relationship, and Contact-Contact Relationship objects.
products:
  - Financial Services
release: "264"
---
# Verify Read Access to Fields

To view an ARC graph, users must have read access to the fields on the Contact, Account, Reciprocal Role, Account-Contact Relationship, Account-Account Relationship, and Contact-Contact Relationship objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Verify and grant read access to fields listed in the table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d316694e66">Object Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d316694e68">Field Name</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d316694e66 ">Contact</td>
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d316694e68 ">
              <p>Name</p>
              <p style="margin-bottom:0;">AccountID</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d316694e66 ">Account</td>
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d316694e68 ">Name</td>
          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d316694e66 ">Reciprocal Role</td>
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d316694e68 ">InverseRole__c</td>
          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d316694e66 ">Account Contact Relationship</td>
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d316694e68 ">
              <p>Roles</p>
              <p>AccountId</p>
              <p>IsActive</p>
              <p>ContactId</p>
              <p>PrimaryGroup__c</p>
              <p>IncludeInGroup__c</p>
              <p>Primary__c</p>
              <p>IsDirect</p>
              <p style="margin-bottom:0;">Rollups__c</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d316694e66 ">Account Account Relationship</td>
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d316694e68 ">
              <p>Role__c</p>
              <p>Active__c</p>
              <p>Account__c</p>
              <p>RelatedAccount__c</p>
              <p style="margin-bottom:0;">AssociationType__c</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d316694e66 ">Contact Contact Relationship</td>
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d316694e68 ">
              <p>Role__c</p>
              <p>StartDate__c</p>
              <p>EndDate__c</p>
              <p>Contact__c</p>
              <p>Active__c</p>
              <p style="margin-bottom:0;">RelatedContact__c</p>
            </td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter profiles, and then click a profile.
2. Under Field-Level Security, find Contact, and click **View**.
3. Validate that the profile has Read permissions to the fields. If not, grant the permissions and save your changes.
4. Complete the steps for the other objects.

#### See Also

- [_Manage Data Access_: Field-Level Security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US)