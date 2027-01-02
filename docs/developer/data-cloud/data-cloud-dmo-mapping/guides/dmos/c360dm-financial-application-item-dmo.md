---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6871d5f0be48dd2ef7f9583642d609c4166f68c02e7792c13234de9816ab488a
title: Financial Application Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-financial-application-item-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-financial-application-item-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba643af90dcfef53954920f7c112cef9db2bc6c2ff035b33c6e39de3b8ab955b
products:
  - Data 360
---
# Financial Application Item DMO

The Financial Application Item DMO represents an item in an application and its related financial product and attributes.

## API Name

`ssot__FinancailApplicationItem_dlm`

## Category

Profile

## Primary Subject Area

Application Form

## Primary Key Label

Financial Application Item ID (`ssot_Id_c`).

## Relationships

| DMO Label                  | DMO Field Label     | Cardinality       | Related DMO Label | Related DMO Field Label | Data Bundle or Origin |
| -------------------------- | ------------------- | ----------------- | ----------------- | ----------------------- | --------------------- |
| Financial Application Item | Application Item Id | Many To One (N:1) | Application Item  | Id                      | Lending               |

## Fields

| Label                          | API Name                               | Description                                                                                    | Data Type | Data Bundle or Origin |
| ------------------------------ | -------------------------------------- | ---------------------------------------------------------------------------------------------- | --------- | --------------------- |
| Financial Application Item ID  | `ssot__Id__c`                          | Primary key.                                                                                   | Text      | Lending               |
| Name                           | `ssot__Name__c`                        | The name of the financial application item.                                                    | Text      | Lending               |
| Application Item               | `ssot__ApplicationItemId__c`           | The related application item.                                                                  | Text      | Lending               |
| Disbursement Method            | `ssot__DisbursementMethodId__c`        | The disbursement method for the loan amount. For example, cheque and direct deposit.           | Text      | Lending               |
| Ownership Type                 | `ssot__OwnershipTypeId__c`             | The ownership type of the application form product. For example, Individual, Joint, and Trust. | Text      | Lending               |
| Loan Type ID                   | `ssot__LoanTypeId__c`                  | The loan type requested. For example, personal loan, auto loan, HELOC, and home loan.          | Text      | Lending               |
| Applicant Visible Status       | `ssot__ApplicantVisibleStatusId__c`    | The status of the application form product that is visible to the applicant.                   | Text      | Lending               |
| Is Checkbook Required          | `ssot__IsCheckbookRequired__c`         | Indicates if a checkbook is required (true) or not (false) for the application form product.   | Boolean   | Lending               |
| Is ATM Card Required           | `ssot__IsATMCardRequired__c`           | Indicates whether an ATM card is required (true) or not (false).                               | Boolean   | Lending               |
| Has Opted Automatic Payment    | `ssot__HasOptedAutomaticPayment__c`    | Indicates whether the applicant opted in for automatic payments (true) or not (false).         | Boolean   | Lending               |
| Has Opted Electronic Statement | `ssot__HasOptedElectronicStatement__c` | Indicates whether the customer opted in for electronic statements (true) or not (false).       | Boolean   | Lending               |
| Loan to Value Ratio            | `ssot__LoanToValue RatioNumber__c`     | The percentage of collateral value covered by the loan amount to be financed.                  | Number    | Lending               |
| Down Payment Amount            | `ssot__DownPaymentAmount__c`           | The amount of money paid toward a loan before the start date of the loan.                      | Number    | Lending               |
| Loan Purpose Description       | `ssot__LoanPurposeDescription__c`      | The reason for the loan.                                                                       | Text      | Lending               |
| Requested Amount               | `ssot__RequestedAmount__c`             | The amount requested as part of the application.                                               | Number    | Lending               |
| Requested Term Months          | `ssot__RequestedTermMonths__c`         | The length of the loan in months.                                                              | Number    | Lending               |
