---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83b5cbf0ddede6bcea039b43fb022399ceee191227730ea26ad3e2f90671aff7
title: BillingAccount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-billingaccount.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-billingaccount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0139c728e3e1058b46f538875b4f571b61685b54392c4f9f3494ddf16858822
products:
  - Energy and Utilities
---

# BillingAccount

Represents the customer's billing controls in the backend system. Used to set up and maintain details such as bill frequency, bill format, and autopay details. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BillCopiesRequested

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of bill copies per month requested by the customer.

### BillingEmailAddress

-   **Type**: email
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Email address to use for email delivery of bills.

### ContactPreferenceType

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Update
-   **Description**: Specifies the preferred method of communications to the contacts in this account such as mail, email or phone.
-   **Possible values**:

    -   `Email`
    -   `Phone`
    -   `SMS`

### CreditRating

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The credit rating of the customer

### CreditScore

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The credit score of the customer

### CustomerClass

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Speficies the grouping of accounts by attributes such as residential, small or medium businesses etc. Used to drive accounting processes, business logic, and validation rules.
-   **Possible values**:

    -   `Commercial`
    -   `Industrial`
    -   `Retail`
    -   `Small Scale`

### ExtlBillCycle

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the grouping that controls when a bill is produced.
-   **Possible values**:

    -   `Annual`
    -   `Monthly`
    -   `Quarterly`

### ExtlBillDeliveryMethod

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the chosen method to receive bills.
-   **Possible values**:

    -   `EBill`
    -   `Paper`
    -   `SMS`

### ExtlBillFormat

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the format of the bill that the customer receives, such as a detailed or a summary bill.
-   **Possible values**:

    -   `Detailed Statement`
    -   `Group Bill`
    -   `Summary Bill`

### ExtlBillFrequency

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the the frequency at which bills are generated such as Monthly, Quarterly or Weekly.
-   **Possible values**:

    -   `Monthly`
    -   `Quarterly`
    -   `Weekly`

### ExtlReferenceIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The external identifier for the billing system.

### ExtlTaxExmpEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date until which the tax exemption is valid.

### ExtlTaxExmpPercentage

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Tax exemption percentage the account is eligible for.

### ExtlTaxExmpStartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date from which the tax exemption is valid.

### ExtlTaxExmpType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of tax exemption the account is eligible for.
-   **Possible values**:

    -   `Energy Tax Incentives`
    -   `Lower Income Group`

### ExtlTaxIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The external tax identifier number for this customer.

### IsAutopayEnabled

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the customer has opted for automatic payment.
-   **Default value**: `false`

### IsBillingHold

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether billing is suspended on this customer's account
-   **Default value**: `false`

### PrimaryBillAddr

-   **Type**: address
-   **Properties**: Filter, Nillable
-   **Description**: Address to which bills are to be sent

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the customer billing account.
-   **Default value**: `Active`
-   **Possible values**:

    -   `Active`
    -   `Inactive`
    -   `Suspended`

### TmpBillingAddr

-   **Type**: address
-   **Properties**: Filter, Nillable
-   **Description**: The alternative address if the bill should not be sent to the customer's primary address

### TmpBillingAddrEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The end date when the alternate billing address should be used

### TmpBillingAddrStartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The start date when the alternate billing address should be used

