---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4efa4b9b0e781ea94d2c94024795330841bf998b8f799180c70be6a431bc7815
title: LegalEntity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/standard-objects/sforce-api-objects-legalentity.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-legalentity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 708b23e16ba9073c245421fe95c9a254478ed3e958b62ca6d867d7c5f1142c26
products:
  - Revenue Cloud
---

# LegalEntity

Represents the way an organization is structured. An organization can be a single legal entity or it can comprise more than one legal entity. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

You need the Accounts Receivables Admin permission set to access this object.

## Fields

### AccountsReceivableGlAccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The general ledger account for accounts receivables. Available in API version 69.0 and later.

This field is a relationship field.

- **Relationship Name**: AccountsReceivableGlAccount
- **Refers To**: GeneralLedgerAccount

### CompanyName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the company that this legal entity represents.

### Description

- **Type**: textarea
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Additional details about the legal entity.

### EmailTemplateId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: A template that's used to send emails for the legal entity. This field is available in API version 65.0 and later.

This field is a relationship field.

- **Relationship Name**: EmailTemplate
- **Refers To**: EmailTemplate

### FgnExchRevaluationRateMethod

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the foreign exchange revaluation rate method for the legal entity. Available in API version 69.0 and later.

Valid values are `AccountingPeriodAverageRate`—Accounting Period Average Rate or `PeriodEndRate`—Period End Rate.

The default value is `PeriodEndRate`.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed a legal entity indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed a legal entity. If this value is null, it’s possible that the user only accessed the legal entity or a related list view (`LastReferencedDate`), but not viewed the legal entity itself.

### LegalEntityAddress

- **Type**: address
- **Properties**: Filter, Nillable
- **Description**: The address of the company that this legal entity represents. See [Address Compound Fields](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/compound_fields_address.htm) for details on compound address fields.

### LegalEntityReference

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The identifier of the external record for which the legal entity was created. Available in API version 69.0 and later.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Required. The name of the legal entity.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Required. The ID of the record owner.

This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### RealizedGainGlAccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The general ledger account that’s used to post realized foreign exchange gains in transaction journals for the legal entity. Available in API version 69.0 and later.

This field is a relationship field.

- **Relationship Name**: RealizedGainGlAccount
- **Refers To**: GeneralLedgerAccount

### RealizedLossGlAccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The general ledger account that’s used to post realized foreign exchange losses in transaction journals for the legal entity. Available in API version 69.0 and later.

This field is a relationship field.

- **Relationship Name**: RealizedLossGlAccount
- **Refers To**: GeneralLedgerAccount

### SettlementLevel

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies whether payments and credits are applied to the entire invoice at the header level or to individual invoice lines at the line level for this legal entity. Available in API version 69.0 and later.

Valid values are `Header` or `Line`.

### ShouldAttachInvoiceDocToEmail

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether to attach the invoice PDF document to the email that's sent for the legal entity (`true`) or not (`false`). This field is available in API version 65.0 and later.

The default value is `false`.

### ShouldCalcFgnExchInFuncCrcy

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the unrealized and realized foreign exchange gains or losses transaction journals uses functional currency (true) or corporate currency (false). Available in API version 69.0 and later.

The default value is `false`.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The status of the legal entity.

Valid values are `Active` or `Inactive`.

### TaxRoundingLevel

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies when tax amounts are rounded for this legal entity. Available in API version 69.0 and later.

Valid values are:

- `Header`—Tax amounts are rounded at the object header.
- `Line`—Tax amounts are rounded at the line level.
- `Tax`—Tax amounts are rounded when they’re calculated.

### UnrealizedGainGlAccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The general ledger account that’s used to post unrealized foreign exchange gains in transaction journals for the legal entity. Available in API version 69.0 and later.

This field is a relationship field.

- **Relationship Name**: UnrealizedGainGlAccount
- **Refers To**: GeneralLedgerAccount

### UnrealizedLossGlAccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The general ledger account that’s used to post unrealized foreign exchange losses in transaction journals for the legal entity. Available in API version 69.0 and later.

This field is a relationship field.

- **Relationship Name**: UnrealizedLossGlAccount
- **Refers To**: GeneralLedgerAccount
