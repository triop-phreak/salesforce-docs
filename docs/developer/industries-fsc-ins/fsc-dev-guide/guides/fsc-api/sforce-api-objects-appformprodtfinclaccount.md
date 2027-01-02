---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51baffba49ce63e2d2ffd14dcda0da98cf9cccc7e0c460186cd8c56d1bf18fe8
title: AppFormProdtFinclAccount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-appformprodtfinclaccount.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-appformprodtfinclaccount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d76af7277b94dc471d69596e45a7d48b548eaba776282c01a78e12d39ef7d9b4
products:
  - Financial Services
---

# AppFormProdtFinclAccount

Represents the financial account created for the financial product approval for managing disbursement and repayment. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`


## Fields

### ApplicationFormProductId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The loan product associated with the application form product financial account.

  This field is a relationship field.

- **Relationship Name**: ApplicationFormProduct
- **Relationship Type**: Master-detail
- **Refers To**: ApplicationFormProduct (the master object)

### FinancialAccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The financial account created after loan approval for managing disbursement and repayment.

  This field is a relationship field.

- **Relationship Name**: FinancialAccount
- **Refers To**: FinancialAccount

### FinancialAccountNumber

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The loan account number associated with the application form product financial account.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it's possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: An auto-generated string assigned to the record.
