---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 280a3c6a5cfe3a1dfee15d79baa38d98313624f3937f2c0629224a913dcbc8ed
title: Custom Metadata Relationship Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/custommetadatatypes_relationships_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_relationships_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2878c9d6b097c872631a03a68bc1ed7a2b387b379f9ad250a81680d6a57f1234
description: Before you start using custom metadata relationships, keep these considerations in mind.
products:
  - Salesforce Platform
release: "264"
---
# Custom Metadata Relationship Considerations

Before you start using custom metadata relationships, keep these considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
              <strong>Developer</strong> Editions
            </p>
            <p style="margin-bottom:0;">You can create, edit, and delete custom metadata type records
              from installed packages in: <strong>Group</strong> and <strong>Professional</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

- You can query custom metadata relationships the same way you query normal relationships.
- You need the Customize Application permission to view custom metadata type records.
- You can’t relate public custom metadata types to protected custom metadata types. Protected custom metadata types _can_ be related to public custom metadata types.
- If you use SOQL to query a custom metadata type, the results include only those records that reference objects you have permission to access. However, a similar query using Setup or the Metadata API results in all relevant records, including records that reference objects you cannot access.
- You can’t install a package that contains custom metadata type records whose relationship fields reference objects that your org can’t access. The installation error message includes the list of objects to which you need access.
- You can install a package that contains custom objects for which you don’t have an active license. However, those records do not appear in SOQL queries for any users until you acquire the license to the objects.
- If you don’t have permission to view an object in Setup, relationship field values that reference that object appear as plain text rather than links.
- To set the EntityDefinition object as a new value on a relationship field, your org must be able to access the object. However, if your org can’t access to relationship field objects for existing records, you can still edit the record and change other field values. Your org can lack access if, for example, the record is part of a package for which you don’t have an active license.
- A relationship field with the EntityDefinition domain can be a custom or standard object. The following rules apply to the metadata relationship field type. The entity:
    - Must be publicly exposed
    - Can be queried using the API
    - Supports Apex triggers
    - Is customizable
    - Supports layouts
    - Is not part of a union, such as a task, activity, event, holiday
    - Is not a setup entity, such as a permission set or a user
- Unsupported values for a relationship field with the EntityDefinition domain are:
    - A type of activity, such as a Task or Event
    - A Trialforce object, such as a SignupRequest
    - sObjects:
        - FieldPermissions
        - Group
        - GroupMember
        - ObjectPermissions
        - PermissionSet
        - PermissionSetAssignment
        - QueueSObject
        - ObjectTerritory2AssignmentRule
        - ObjectTerritory2AssignmentRuleItem
        - RuleTerritory2Association
        - SetupEntityAccess
        - Territory2
        - Territory2Model
        - UserTerritory2Association
        - User
        - UserRole
        - UserTerritory
        - Territory

#### See Also

- [Custom Metadata Types](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_overview.htm&release=264.0.0&type=5 "You can create your own declarative developer frameworks for internal teams, partners, and customers. Rather than building apps from data, you can build apps that are defined and driven by their own types of metadata. Metadata is the information that describes the configuration of each customer’s organization.")
- [Create a Relationship to a Custom Metadata Type or Entity Definition](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_relationships_create.htm&release=264.0.0&type=5 "Create direct relationships to a custom metadata type or entity definition.")