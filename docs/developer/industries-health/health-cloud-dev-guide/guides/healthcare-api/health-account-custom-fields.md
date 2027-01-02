---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c6c1fbdb3059ad4d6b0ddd589f43bc6046e07e7780206d38489774c557e574b
title: Fields on Account
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/health-account-custom-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/health-account-custom-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6070752bafb23f3f2f2d1320d9c681c5cb7894347b3be100034ac6d9a63b37b
products:
  - Health
---

# Fields on Account

Health Cloud fields extend the standard Account object to represent information about patients and providers.

**See Also**  


-   [Payer](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/health-payer.md)

-   [*Object Reference for the Salesforce Platform*: Account](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_account.htm)

## Fields

### EffectiveDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date from when the person account is effective.

### EndDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date from when the person account is no longer effective.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the person account is active (true) or not (false).
-   **Default value**: `false`

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The identifier of the record in its source system. This field can’t be encrypted.

### SourceSystemModifiedDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date that the record was last modified in its source system.

