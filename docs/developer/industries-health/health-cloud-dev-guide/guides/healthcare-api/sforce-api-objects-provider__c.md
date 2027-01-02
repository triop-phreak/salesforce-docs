---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f03f686e4a6b51529f797d1defbe1a5e7de6164bd76fac2da7dc69220299c950
title: Provider__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-provider__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-provider__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad88d17412fb22f36114ed0bf8b64f0873eeac4390176ed92732834f5c1ad279
products:
  - Health
---

# Provider__c

Represents a person providing healthcare.

## Supported Calls

create(), delete(), describeLayout(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### Active__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether this provider is actively practicing.

### EHRPractitioner__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Lookup to the EhrPractictioner object.

### RelatedContact__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Lookup to the Contact object if the record originates from a contact relationship.

### RelatedUser__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Lookup to the User object if the record originates from a user.

