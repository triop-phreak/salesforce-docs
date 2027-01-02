---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 252b1f6e4d99ae0597ff891264f8db4fc8ee9e0c80ae34f1750fd77d580b4527
title: MktAudienceList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/fields-on-standard-objects/sforce-api-objects-mktaudiencelist.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-mktaudiencelist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c904510caa16f1f719ae700509856dfbc1c6ffb827f77cd9f0cbbca50b69ca78
products:
  - Energy and Utilities
---

# MktAudienceList

Each row represents a marketing audience that's generated based on the specific rules and criteria associated with a Marketing Audience List Template. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

### FilterCriteria

- **Type**: textarea
- **Properties**: Create, Nillable
- **Description**: Stores the JSON-formatted filter criteria that are applied when the marketing audience list is created.

### RelatedRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: The incident or service outage that's associated with the marketing audience list.

This field is a polymorphic relationship field.

- **Relationship Name**: RelatedRecord
- **Refers To**: Incident, ServiceOutage

### UsageType

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: Specifies the usage type that created the marketing audience list.

Possible values are:

- `EMERG_MGMT`
- `MARKETING`
