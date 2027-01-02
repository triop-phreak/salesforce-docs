---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58e6b5bcd87f6a96308688de1787abae0151320e0d1a322d3c30a5f6ddecac4b
title: Loyalty Management Fields on InternalOrganizationUnit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/sforce-api-objects-internalorganizationunit.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-internalorganizationunit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b3ec974cf45b6fec510e7a560e006b290bf5fe6e33a4a76535e5a4d824611fb
products:
  - Loyalty Management
---

# Loyalty Management Fields on InternalOrganizationUnit

Standard fields extend the InternalOrganizationUnit object for use in Loyalty Management to represent to information about Global Promotion Management’s connection with a Marketing Cloud business unit. The Loyalty Management fields on InternalOrganizationUnit are available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

The Delivery field is only available in orgs where Global Promotions Management is enabled.

## Fields

### BusinessUsage

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The business purpose of the record.

Possible values are:

-   `UNIFIED_PROMOTIONS`—Global Promotions Management

### EmailConfiguration

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The send classification that’s used by the connected Marketing Cloud business unit to send emails.

### OrganizationIdentifier

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The name of the company’s Marketing Cloud business unit that Global Promotions Management is connected to.

