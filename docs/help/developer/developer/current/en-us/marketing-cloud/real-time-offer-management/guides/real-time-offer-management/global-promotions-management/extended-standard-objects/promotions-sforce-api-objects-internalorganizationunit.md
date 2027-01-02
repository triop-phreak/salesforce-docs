---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc38f65463e31e7e535f7ed5dcab215541ca83f0d58e876888c345106242bc16
title: Global Promotion Management Fields on InternalOrganizationUnit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/global-promotions-management/extended-standard-objects/promotions-sforce-api-objects-internalorganizationunit.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/promotions-sforce-api-objects-internalorganizationunit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 060af7cd89b751b89e2beca150a763b1f649ae5bff03ad4dc6b81ddf0c168b6e
products:
  - Marketing
---

# Global Promotion Management Fields on InternalOrganizationUnit

Standard fields extend the InternalOrganizationUnit object to represent information about Global Promotion Management’s connection with a Marketing Cloud business unit. The Global Promotion Management fields on InternalOrganizationUnit are available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BusinessUsage

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The business purpose of the record.
-   **Possible values**:

    -   `UNIFIED_PROMOTIONS`—Global Promotions Management

### EmailConfiguration

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The send classification that’s used by the connected Marketing Cloud business unit to send emails.

### OrganizationIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the company’s Marketing Cloud business unit that Global Promotions Management is connected to.

