---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5031a31efab9d057c7ce07361026a5b8f0f17c78b91ff810e503c8120e160933
title: Financial Account Interest Rate DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-financial-account-interest-rate-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-financial-account-interest-rate-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62496cf04307a84711700f52d6029bc10f8d13a5683216352a68c780407eac78
products:
  - Data 360
---
# Financial Account Interest Rate DMO

The Financial Account Interest Rate DMO represents the interest rate associated with a financial account.

## API Name

`ssot__FinancialAccountInterestRate__dlm`

## Category

Profile

## Primary Subject Area

Financial Account

## Primary Key Label

Financial Account Interest Rate (`ssot_Id_c`).

## Relationships

| DMO Label                       | DMO Field Label      | Cardinality       | Related DMO Label | Related DMO Field Label | Data Bundle or Origin    |
| ------------------------------- | -------------------- | ----------------- | ----------------- | ----------------------- | ------------------------ |
| Financial Account Interest Rate | Financial Account ID | Many To One (N:1) | Financial Account | ID                      | Financial Services Cloud |

## Fields

| Label                      | API Name                       | Description                              | Data Type | Data Bundle or Origin    |
| -------------------------- | ------------------------------ | ---------------------------------------- | --------- | ------------------------ |
| Description                | `ssot__Description__c`         | The financial account description.       | Text      | Financial Services Cloud |
| End Date                   | `ssot__EndDate__c`             | The end date of the interest rate limit. | Date Time | Financial Services Cloud |
| Financial Account ID       | `ssot__FinancialAccountId__c`  | The associated financial account.        | Text      | Financial Services Cloud |
| Financial Interest Rate ID | `ssot__Id__c`                  | The primary key.                         | Text      | Financial Services Cloud |
| Interest Rate Percent      | `ssot__InterestRatePercent__c` | The interest rate percentage.            | Number    | Financial Services Cloud |
| Interest Rate Type         | `ssot__InterestRateType__c`    | The interest rate type.                  | Text      | Financial Services Cloud |
| Name                       | `ssot__Name__c`                | The interest rate name.                  | Text      | Financial Services Cloud |
| Start Date                 | `ssot__StartDate__c`           | The start date of the limit.             | Date Time | Financial Services Cloud |
