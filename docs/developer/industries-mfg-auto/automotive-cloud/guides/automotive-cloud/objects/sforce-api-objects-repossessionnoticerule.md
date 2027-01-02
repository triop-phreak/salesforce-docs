---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99008d7f2e2d12a736444f285f7b7a0052990b0d68f99ededa41ba1277118296
title: RepossessionNoticeRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-repossessionnoticerule.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-repossessionnoticerule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d694508fe67c67e9e2b976f1bea02c70d9ba7203126068b736731e26b45a175e
products:
  - Automotive
---

# RepossessionNoticeRule

Represents a rule that defines the legal notice requirements for a repossession scenario in a given jurisdiction. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `Description`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: An explanation of the rule's purpose, intended for administrators reviewing or maintaining the rule set.

### `EffectiveEndDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date on which this rule stops being active.

### `EffectiveStartDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The date on which this rule becomes active.

### `JurisdictionCode`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The state or regional jurisdiction whose law this rule implements.

### `MinimumDelinquencyDays`

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The minimum number of days an account must be past due for this rule to apply at the time of evaluation.

### `NoticeDeliveryChannel`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The delivery channel required for the notice, such as certified mail or email. Possible values are: `EMAIL`, or `DIRECT_POST`.

### `NoticeExpirationDays`

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of days after notice delivery until the milestone expires for the repossession notice rule.

### `NoticeType`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The type of legal notice this rule requires. Possible values are: `RightToCureNotice`, or `NoticeOfDefault`.

### `OutstandingBalance`

-   **Type**: currency
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The minimum outstanding balance an account must carry for this rule to apply at the time of evaluation.

### `ProductType`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of financial product this rule applies to. Possible values are: `AUTO_LOAN`, or `AUTO_LEASE`.

### `RepossessionReason`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The type of reason for initiating the repossession, such as delinquency, lease end, or voluntary surrender.

