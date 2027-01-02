---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09a251eaa7658a561048693fd2cfcbd044a7acdb1e6378ba3172ba4e61be89c4
title: Insurance Policy DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-insurance-policy-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-insurance-policy-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4322db2e5b95fd5e0f3208d4349632bb2713fb80c01d5d7c420de075c27e3c8
products:
  - Data 360
---
# Insurance Policy DMO

The Insurance Policy DMO represents an insurance policy, such as home or life.

## API Name

`ssot__InsurancePolicy__dlm`

## Category

Profile

## Primary Subject Area

Financial Account

## Primary Key Label

Insurance Policy ID (`ssot_Id_c`).

## Relationships

| DMO Label         | DMO Field Label      | Cardinality       | Related DMO Label | Related DMO Field Label | Data Bundle or Origin    |
| ----------------- | -------------------- | ----------------- | ----------------- | ----------------------- | ------------------------ |
| Insurance Policy  | Financial Account ID | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |
| Financial Account | Insurance Policy ID  | Many To One (N:1) | Insurance Policy  | ID                      | Financial Services Cloud |

## Fields

| Label                   | API Name                         | Description                                                   | Data Type | Data Bundle or Origin    |
| ----------------------- | -------------------------------- | ------------------------------------------------------------- | --------- | ------------------------ |
| Currency                | `ssot__Currency__c`              | The associated currency.                                      | Text      | Financial Services Cloud |
| Description             | `ssot__Description__c`           | The description of the insurance policy.                      | Text      |                          |
| Financial Account ID    | `ssot__FinancialAccountID__c`    | The associated financial account.                             | Text      |                          |
| Insurance Policy ID     | `ssot__Id__c`                    | The primary key.                                              | Text      |                          |
| Insurance Policy Number | `ssot__InsurancePolicyNumber__c` | The insurance policy number.                                  | Text      |                          |
| Insured Amount          | `ssot__InsuredAmount__c`         | The insurance policy amount.                                  | Number    |                          |
| Name                    | `ssot__Name__c`                  | The name of the insurance policy.                             | Text      |                          |
| Premium Amount          | `ssot__PremiumAmount__c`         | The amount paid to the insurer for insurance policy coverage. | Number    |                          |
| Renewal Date            | `ssot__RenewalDate__c`           | The due date of the insurance policy renewal.                 | Date Time |                          |
