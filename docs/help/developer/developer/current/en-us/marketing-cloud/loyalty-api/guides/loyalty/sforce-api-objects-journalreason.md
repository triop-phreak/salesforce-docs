---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1f48fc8dfc7bce6237c71799ce37341ec5ac82291b429586124da0ba2a85c14
title: JournalReason
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/sforce-api-objects-journalreason.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-journalreason.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1381b4adc930eaa5c12c4b68d1cb52b9dd22c4cd75f4aa9cb2faac165bc1ce04
products:
  - Loyalty Management
---

# JournalReason

 Represents a view that specifies the reason for the action that created a transaction journal. This object is available in API version 51.0 and later.

**note:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

**See Also**  


-   [*Salesforce Help*: Prerequisites for Managing Member Transactions](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_journal_prerequisities.htm)

## Fields

### ApiName

**Type:** string

**Properties:** Filter, Group, idLookup, Sort

**Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

### IsActive

**Type:** picklist

**Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort

**Description:** Specifies if the Journal Reason picklist values in the Transaction Journal entity are active.

Possible values are:

-   `active`
-   `deleteInProgress`
-   `inactive`

### JournalReasonType

**Type:** picklist

**Properties:** Filter, Group, Nillable, Restricted picklist, Sort

**Description:** Provides the reason for the action that created a transaction journal.

Possible values are:

-   `AccrualReversal`—Accrual Reversal
-   `ManualPointsAdjustment`—Manual Points Adjustment
-   `RedemptionReversal`—Redemption Reversal

### MasterLabel

**Type:** string

**Properties:** Filter, Group, Nillable, Sort

**Description:** The label of the Journal Reason picklist.

