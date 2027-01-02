---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac191ea179877c814702501595da093db8ce25d0a9296364aa2a4ef9b94d4a60
title: AccountRole
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_accountrole.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_accountrole.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47dd04e369e66f30b32886d354aae053007e57bb5e144e0c4226f4472ca0ba1e
products:
  - Consumer Goods
---
# AccountRole

Each row represents a specific role that an account plays in a business process, such as Bill-to Party,Orderer, or Payer. These account roles help streamline order processing, delivery, billing, and invoicing in Consumer Goods Cloud.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The related account.

This is a relationship field.

**Relationship Name:** Account

**Relationship Type:** Lookup

**Refers To:** Account

### AllowedOrdererType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Define the type of orderers allowed for a specific order template.

Possible values are:

-   `Direct`
-   `Indirect`
-   `Replenishment`

### DeliveryDocumentTrxnType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the payment processing method for delivery-related documents.

Possible values are:

-   `CashInvoice`
-   `CreditInvoice`
-   `NonValuatedDeliveryNote`
-   `ValuatedDeliveryNote`

### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The end date of the account role.

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The business unit related to the account role.

This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### InvoiceDocumentTrxnType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the payment processing method for invoices.

Possible values are:

-   `CashInvoice`
-   `CreditInvoice`
-   `CreditMemo`
-   `NoPayment`

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

### OrderDocumentTrxnType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the payment processing method for order-related documents.

Possible values are:

-   `CashOrder`
-   `CreditOrder`
-   `VanSalesCashInvoice`
-   `VanSalesNoPaymentInvoice`

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### PresetQtyModificationType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the modification method for delivery document quantities.

Possible values are:

-   `Decrease`
-   `Increase`
-   `No`
-   `Yes`

### Role

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Specifies the business role of the related account.

Possible values are:

-   `BillingAccount`
-   `Broker`
-   `BudgetHolder`
-   `DeliveryRecipient`
-   `OrderingAccount`
-   `Payer`
-   `PlanningAccount`
-   `PlanningPromotion`
-   `PromotionParticipant`
-   `RetailStore`

### StartDate

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The start date of the account role.

### UsageType

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Specifies the business process of the record.

Possible values are:

-   `Retail`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[AccountRoleHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[AccountRoleOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[AccountRoleShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
