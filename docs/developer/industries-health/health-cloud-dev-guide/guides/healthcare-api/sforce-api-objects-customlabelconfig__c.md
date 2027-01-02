---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 562a588ddfecc986fd24a19d91773eda87c3463af4184a8fdc1dc0e3f0b5f484
title: CustomLabelConfig__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-customlabelconfig__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-customlabelconfig__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6171383203578cfb9013f8daef7a8f42e78c5a513e899d22221355cd0dbc56ce
products:
  - Health
---

# CustomLabelConfig__c

Represents a custom label in Health Cloud.

## Supported Calls

create(), delete() ,describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), undelete(), update(), upsert()

## Fields

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the custom label configuration. Limit: 255 characters.

### NewLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Name of the new label.

### ObjectFieldName__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the object field.

### ObjectName__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the object.

### ObjectRecordType__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The object record type.

### RelationshipName__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the relationship.

### ViewName__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the view.

