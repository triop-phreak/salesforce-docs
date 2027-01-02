---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6eec6617559bda1639c2c90ec068c3a2ad6c4e8eaf94df6c422dc136783fcb78
title: RecordVisibility
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-recordvisibility.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-recordvisibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f81a3c49acd4ed1ecd0808345273134fecb2914af91f397038a7a1f37e70f0d
products:
  - Salesforce Platform
---
# RecordVisibility

RecordVisibility (Pilot)

Represents the visibility attributes that determine a record’s read access.

## Version

This object is read only and is available in API version 46.0 and later.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you need a CRM Analytics license or to contact Salesforce to participate in the pilot program. You must also have the “View All Data” or “Enable RecordVisibility API” user permission.

  **note:** We provide the RecordVisibility object to selected customers through a pilot program that requires agreement to specific terms and conditions. To be nominated to participate in the program, contact Salesforce. Pilot programs are subject to change, and we can’t guarantee acceptance. The RecordVisibility object isn’t generally available unless or until Salesforce announces its general availability in documentation or in press releases or public statements. We can’t guarantee general availability within any particular time frame or at all. Make your purchase decisions only on the basis of generally available products and features. You can provide feedback and suggestions for the RecordVisibility object in the group in the [Trailblazer Community](https://success.salesforce.com/_ui/core/chatter/groups/GroupProfilePage?g=0F93A000000DN7N).

## Fields

### RecordId

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The ID of the record.

### VisibilityAttribute

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** The visibility attributes that determine the read access of a given record. For example, a user ID, parent record ID, or group ID.

The output of visibility attributes is in JSON format and must be deserialized.

## Usage

Use this object to query the attributes that determine the visibility of one or more records. You can’t create, delete, or update any records using this object.

Up to 200 record IDs can be queried. You can include an `ORDER BY` clause for any field that is being selected in the query.

This sample query returns the visibility attributes for the indicated record.

```
SELECT RecordId, VisibilityAttribute
FROM RecordVisibility
WHERE RecordId=[single ID]      // or Record IN [list of IDs]
```

The `RecordId` and `VisibilityAttribute` fields must be a part of the fields that are being selected despite `RecordId` being used in the filter criteria as well.

RecordVisibility is a foreign key on the records. This query returns the visibility attributes for Account records:

```
SELECT Id, Name, RecordVisibility.VisibilityAttribute
FROM Account
```

You can’t filter `RecordId` fields when using RecordVisibility as a lookup or foreign key.

You can use `RecordVisibilityContext` to filter `WITH` clauses in queries. For more information, see [`WITH `*filteringExpression*](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_with.htm) in the SOQL and SOSL Reference.

