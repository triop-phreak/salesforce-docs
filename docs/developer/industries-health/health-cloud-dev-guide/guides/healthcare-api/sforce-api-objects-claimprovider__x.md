---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88af7045d0d549a7c7ae79807d0e091d038e1058f61e4b676b7e2f5a87823853
title: ClaimProvider__x
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-claimprovider__x.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-claimprovider__x.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e27bb4b4de783430105d79d7da4578d8602adc829afbd69d558c31772ce2532
products:
  - Health
---

# ClaimProvider__x

Represents information about a provider of a service, equipment or medication.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), query(), retrieve(), search(), update(), upsert()

## Fields

### ClaimId__c

-   **Type**: Reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the claim that this record is related to.

### DisplayUrl

-   **Type**: url
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**:

### ExternalId

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Nillable, Sort, Update
-   **Description**:

### Name__c

-   **Type**: Text(64)
-   **Properties**: Create, Filter, Group, NameField, Nillable, Sort, Update
-   **Description**: Name of the claim provider record.

### Provider__c

-   **Type**: Reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the provider that this record is related to.

### ProviderNPI__c

-   **Type**: Text(64)
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: National Provider Identifier (NPI) identification number.

### Role__c

-   **Type**: Text(64)
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Indicates whether the provider is the rendering provider, service provider, or billing provider.

### SourceSystem__c

-   **Type**: Text(64)
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Name of the system that this record was sourced from.

### SourceSystemIdentifier__c

-   **Type**: Text(255)
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the system that this record was sourced from.

### SourceSystemModified__c

-   **Type**: DateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Timestamp of the the most recent update from the source system.

