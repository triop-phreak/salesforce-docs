---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7907c42bfba239ca14f5bd2e5fb4b849234854eba3d1e1eb2788ce1d16d1fe8e
title: EhrProcedurePerformer__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-procedure-performer__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-procedure-performer__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d479a5c8c0544985b8beb45c787dff7aba58f10b2530862691785d3415ba0dcb
products:
  - Health
---

# EhrProcedurePerformer__c

A junction object that relates EhrProcedure__c and EhrPractitioner__c.

## Supported Calls

create(), delete(), describeLayout(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

This packaged object has a standard object counterpart in the Clinical Data Model. We recommend using the standard object because it’s more closely aligned with FHIR v4.0.

## Fields

### EHRPractitioner__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Practitioner involved in the procedure. Lookup to Practitioner__c.

### EHRProcedure__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Procedure performed by the practitioner. Lookup to Procedure__c.

### PerformerRole__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Practitioner’s role during the procedure.

