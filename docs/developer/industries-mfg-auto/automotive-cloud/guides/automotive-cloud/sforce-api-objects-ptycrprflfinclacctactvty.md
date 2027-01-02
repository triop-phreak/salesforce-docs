---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e845b6ec4e61080f1c529a51cb95ddca56f22d1669a679f3140a602d69a1e464
title: PtyCrPrflFinclAcctActvty
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-ptycrprflfinclacctactvty.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-ptycrprflfinclacctactvty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06f7841b437c76d776221ee01f84252f884780ff02b554f6fa41a2b7db8701b2
products:
  - Automotive
---

# PtyCrPrflFinclAcctActvty

Represents information about the payments made by a borrower reported by a credit bureau. Reveals a borrower's payment behavior on past debts, indicating timely, delayed, or skipped payments. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `IsPaymentMadeOnTime`

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the payment was made on time (true) or not (false). The default value is `false`.

### `LastReferencedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### `PartyCreditPrflFinclAcctId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The financial account associated with the payment activity. This field is a relationship field.
-   **Relationship Name**: PartyCreditPrflFinclAcct
-   **Relationship Type**: Master-detail
-   **Refers To**: PartyCreditPrflFinclAcct (the master object)

### `PaymentMonth`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The month of payment. Possible values are: `June`, `August`, or `February`.

### `PaymentYear`

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The year of payment.

## Associated Objects



This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [PtyCrPrflFinclAcctActvtyChangeEvent](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-associated-objects-change-event.md): Change events are available for the object.
-   [PtyCrPrflFinclAcctActvtyHistory](https://developer.salesforce.com/docs/atlas.en-us.260.0.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.



