---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1ede71a940e2062c3a0c8746e1ff3a203b657af3723590260c4dac9b891f5bb
title: Financial Application Item Proposal DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-financialapplicationitemproposaldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialapplicationitemproposaldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c0746ec3bea2d71a7dbdfd470221ab86396f03402f97b5a214f0cd607c273e9
products:
  - Data 360
---
# Financial Application Item Proposal DMO

## Object Properties

**Object API Name:** `ssot__FinancialApplicationItemProposal__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AdditionalInformationText](#additionalinformationtext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FinancialApplicationItemId](#financialapplicationitemid)
- [Id](#id)
- [InterestRateNumber](#interestratenumber)
- [InterestRateType](#interestratetype)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_Id](#kq_id)
- [MonthlyPaymentAmount](#monthlypaymentamount)
- [Name](#name)
- [ProposalAmount](#proposalamount)
- [ProposalStage](#proposalstage)
- [SelectedBy](#selectedby)
- [TermInMonths](#terminmonths)
- [TotalInterestAmount](#totalinterestamount)
- [ValidityEndDate](#validityenddate)
- [ValidityStartDate](#validitystartdate)

### AdditionalInformationText

- **Field API Name:** `ssot__AdditionalInformationText__c`
- **Data Type:** TEXT
- **Description:** The additional information about the proposal.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FinancialApplicationItemId

- **Field API Name:** `ssot__FinancialApplicationItemId__c`
- **Data Type:** TEXT
- **Description:** Reference to the financial application item.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this FinancialApplicationItemProposal record. Maximum size is 15 characters.

### InterestRateNumber

- **Field API Name:** `ssot__InterestRateNumber__c`
- **Data Type:** DOUBLE
- **Description:** The interest rate for the product.

### InterestRateType

- **Field API Name:** `ssot__InterestRateType__c`
- **Data Type:** TEXT
- **Description:** The type of interest rate for the product. For example, Fixed, Variable.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the offer is active (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MonthlyPaymentAmount

- **Field API Name:** `ssot__MonthlyPaymentAmount__c`
- **Data Type:** DOUBLE
- **Description:** The monthly payment amount.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the financial application item proposal.

### ProposalAmount

- **Field API Name:** `ssot__ProposalAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount of the proposal.

### ProposalStage

- **Field API Name:** `ssot__ProposalStage__c`
- **Data Type:** TEXT
- **Description:** The stage of the proposal. For example, Pre-qual, Final.

### SelectedBy

- **Field API Name:** `ssot__SelectedBy__c`
- **Data Type:** TEXT
- **Description:** Specifies who selected the proposal. For example, Financial Institution, Applicant, Both.

### TermInMonths

- **Field API Name:** `ssot__TermInMonths__c`
- **Data Type:** DOUBLE
- **Description:** The term length in months.

### TotalInterestAmount

- **Field API Name:** `ssot__TotalInterestAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total interest amount for the financial application item proposal.

### ValidityEndDate

- **Field API Name:** `ssot__ValidityEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of the proposal.

### ValidityStartDate

- **Field API Name:** `ssot__ValidityStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the proposal.
