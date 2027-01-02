---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a550f642ee409de686fb473fa2e89c87a377cba357fdc5449dfee27bff98658d
title: FinServ Opportunity Custom Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/fsc-api-objects-opportunity-custom-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-api-objects-opportunity-custom-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3d977ade3640d2270db7bf71a35bcb07bf06a455c2d79b5f8bacb0fb2e1c03a
products:
  - Financial Services
---

# FinServ Opportunity Custom Fields

Represents an opportunity associated with an individual. Custom fields extend the Opportunity object for use in Financial Services Cloud.

## Fields

### FinancialAccount__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Financial account associated with this opportunity.

### ReferredByContact__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: External contact referring this opportunity.

### ReferredByUser__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Internal user referring this opportunity.

