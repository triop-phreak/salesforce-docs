---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ebcd498c609aaf1922ab51771f290b4c0128692b257f2aac8c24274e639167f0
title: UserFieldAccess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-userfieldaccess.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-userfieldaccess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d514de3e26ed4711b9ac4b5af35b2e43ab9fa4af3f49b05fda10f0415e62b05f
products:
  - Salesforce Platform
---

# UserFieldAccess

Represents the access that the current user has to a field.

## Version

Introduced in API version 34.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`

## Supported REST API Methods

`Query`

## Fields

### DurableId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier for the field. Always retrieve this value before using it, as the value isn’t guaranteed to stay the same from one release to the next. To simplify queries, use this field.

### EntityDefinitionId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 34.0
- **Description:** ID of the EntityDefinition.

### FieldDefinitionId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 34.0

### IsAccessible

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** If `true`, the user specified in the `User` field has access to view the associated field.
- **Default value:** false

### IsCreatable

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** If `true`, the user specified in the `User` field has access to create records of the associated field.
- **Default value:** false

### IsUpdatable

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** If `true`, the user specified in the `User` field has access to edit the associated field.
- **Default value:** false

### UserId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 34.0
- **Description:** ID of the user specified in the `User` field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-user.html)

## SOQL Limitations

This object doesn't support some SOQL operations.

- **GROUP BY**: Example Query: `SELECT COUNT(qualifiedapiname), isfeedenabled FROM EntityDefinition GROUP BY isfeedenabled`

  Error Returned: `The requested operation is not yet supported by this SObject storage type, contact salesforce.com support for more information.`
- **LIMIT, LIMIT OFFSET**: Example Queries:

  `SELECT qualifiedapiname FROM EntityDefinition LIMIT 5`

  `SELECT qualifiedapiname FROM EntityDefinition LIMIT 5 OFFSET 10`

  An incorrect result is returned because LIMIT and LIMIT OFFSET are ignored.
- **NOT**: Example Query: `SELECT qualifiedapiname FROM EntityDefinition WHERE qualifiedapiname!='Account'`

  Error Returned: `Only equals comparisons permitted`
- **OR**: Example Query: `SELECT qualifiedapiname, keyprefix FROM EntityDefinition WHERE isdeletable=true OR (isfeedenabled=false AND keyprefix='01j')`

  Error Returned: `Disjunctions not supported`
- **INCLUDES**: Example Query: `SELECT ComplianceGroup FROM FieldDefinition WHERE EntityDefinitionId = 'Account' AND ComplianceGroup includes('GDPR')`

  Error Returned: `Unsupported filter type`

