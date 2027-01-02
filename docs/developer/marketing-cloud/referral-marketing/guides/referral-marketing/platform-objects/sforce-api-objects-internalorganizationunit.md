---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 751f2e4f6082cf5b963e63f3d7ff195dbe7648f7b093e97321a583348ac1758f
title: Referral Marketing Fields on InternalOrganizationUnit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/platform-objects/sforce-api-objects-internalorganizationunit.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/sforce-api-objects-internalorganizationunit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 874d70f6391ce3b788a84af1b41362c8a71c52f1b2292e7429b36c87262c541e
products:
  - Marketing
---

# Referral Marketing Fields on InternalOrganizationUnit

Standard fields extend the InternalOrganizationUnit object for use in Referral Marketing to represent to information about Referral Marketing’s connection with a Marketing Cloud business unit. The Referral Marketing fields on InternalOrganizationUnit are available in API version 60.0 and later. These fields are available only for B2C referral programs.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

**See Also**  


-   [InternalOrganizationUnit](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_internalorganizationunit.htm)

## Fields

### `BusinessUsage`

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The business purpose of the record.

Possible value is:

-   `REFERRAL_MARKETING`

### `EmailConfiguration`

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The send classification that’s used by the connected Marketing Cloud business unit to send emails.

### `OrganizationIdentifier`

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The name of the company’s Marketing Cloud business unit that Referral Marketing is connected to.

