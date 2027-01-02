---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b936c410ac4a6412b060e7d110a45a637d972da0b0b58cf47b0bbff68ae70cb
title: Fields on ProductRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/life-sciences-productrequest-custom-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-productrequest-custom-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b90b5c11e94252e1438e8bf52b32ccf8d4ddaf13191d246d1cdf5bf49c00558d
products:
  - Life Sciences
---

# Fields on ProductRequest

Life Sciences Cloud fields extend the standard ProductRequest object for sample order information, including destination user and urgency level.

## Fields

### DestinationLocationUserId

-   **Type**: Reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The primary user of the destination location associated with the product request.

    This field is a relationship field.

-   **Relationship Name**: DestinationLocationUser
-   **Refers To**: User

### UrgencyLevel

-   **Type**: Picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the level of urgency associated with the product request.

