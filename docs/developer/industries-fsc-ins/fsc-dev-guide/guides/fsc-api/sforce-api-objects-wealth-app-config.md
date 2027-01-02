---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d17f69a2c7af13399496f0bb81194f840fe3ee87b72b80186549b6635b181a9b
title: WealthAppConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-wealth-app-config.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-wealth-app-config.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 696623377d77f01b35c2be06a5931fe25f44c48f96343d2ad19b195b0fee3149
products:
  - Financial Services
---

# WealthAppConfig

Represents configuration information for Financial Services Cloud functionality.

## Supported Calls

create(), delete(), describeLayout(), getDeleted(), getUpdated(), query(), retrieve(), undelete(), update(), upsert()

## Fields

### InteractionUpdateFrequency

-   **Type**: double
-   **Properties**: Create, Defaulted on create, Filter,Nillable, Sort, Update
-   **Description**: Frequency (in minutes) with which the Last Interaction and Next Interaction dates are automatically updated. Default is 15 min.

### RejectedReferralStatus

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The lead status used to identify rejected referrals.

