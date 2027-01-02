---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1382c9f13471c9a54af853f7439105829069d3aa10549b2694577a5decff4c90
title: Fields on Account
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/life-sciences-account-custom-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-account-custom-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a698c26eb41938d8040187daf2a57d633469137d5477b69a171f569356710178
products:
  - Life Sciences
---

# Fields on Account

Life Sciences Cloud fields extend the standard Account object to represent information about patients and providers.

## Fields

### Effective Date

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date from when the person account is active.

### End Date

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date from when the person account is no longer active.

### Source System ID

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The identifier of the record in its source system.  This field can’t be encrypted.

