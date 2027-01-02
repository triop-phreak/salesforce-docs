---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8040e04f181295642fe75d38a3ab116ae80039ae4e362d805f4045553929d50
title: FinServ_Revenue__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-revenue.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-revenue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf042c9ecac6724c35d143f9736975a72419a3cc1796a47b9775313723ae5c0a
products:
  - Financial Services
---

# FinServ_Revenue__c

Represents data from Financial Services Cloud and external systems to aggregate revenue streams for an advisor’s book of business.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Account__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Account that `Revenue__c` is related from. This field or `FinancialAccount__c` requires an entry but not both.

### Amount__c

-   **Type**: currency
-   **Properties**: Create, Filter Sort, Update
-   **Description**: Revenue amount.

### Date__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Date when this revenue was made.

### FinancialAccount__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Financial Account that `Revenue__c` is related from. This field or `Account__c` requires an entry but not both.

### SourceSystemId__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: A value that uniquely identifies the revenue in an external data source.

### SubType__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The subtype of revenues. Valid values: Transaction, Advisory, Investment, Custodian, Planning.

### Type__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of revenues. Valid values: Fees, Commission.

