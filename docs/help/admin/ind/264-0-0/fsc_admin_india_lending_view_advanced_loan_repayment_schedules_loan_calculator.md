---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3dd38bbfa9e4a9b2400f5732940edff5ae6d7cf60e0722bcd1b1d8905d15ccfe
title: Advanced Loan Repayment Schedules with Loan Calculator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_view_advanced_loan_repayment_schedules_loan_calculator.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_view_advanced_loan_repayment_schedules_loan_calculator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a4bc9d7fd0ae49d0ac2abc624a9d8119a7bee054d469f8b31f16521665af28d
description: Calculate the overall financial contribution to a loan by using the enhanced digital lending calculator with diverse repayment options. Relationship managers, brokers, and self-serve applicants can customize values in the loan calculator for Amortization, Step-Up, Step-Down, Bullet, and Balloon repayment structures. They can also calculate additional payments and see the impact on the structures.
products:
  - Financial Services
release: "264"
---
# Advanced Loan Repayment Schedules with Loan Calculator

Calculate the overall financial contribution to a loan by using the enhanced digital lending calculator with diverse repayment options. Relationship managers, brokers, and self-serve applicants can customize values in the loan calculator for Amortization, Step-Up, Step-Down, Bullet, and Balloon repayment structures. They can also calculate additional payments and see the impact on the structures.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions where Financial Services Cloud and FSC Service Einstein Add-On are enabled</td></tr></tbody></table>

## Repayment Types

Users can avail the diverse repayment methods to estimate EMI schedules. They can customize the values in the loan calculator view and compare the total loan amount, principal, and interest paid over the loan term.

![Repayment types dropdown that shows the Amortization, Balloon, Step-Up, Step-Down and Bullet options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/digital_lending_india/fsc_admin_lending_repayment_types.png)

A list of repayment methods in the advanced loan calculator.  
| Repayment Type | Description |
| --- | --- |
| Amortization Repayment | Involves paying off a loan in fixed installments throughout the loan term. Each payment covers both the interest and the principal amount. |
| Balloon Repayment | Involves making small payments throughout the loan term, followed by a large final payment to cover the remaining principal. |
| Step-Up Repayment | Involves starting with smaller payments that gradually increase at specified intervals over the loan term. |
| Step-Down Repayment | Involves starting with higher payments that gradually decrease at specified intervals over the loan term. |
| Bullet Repayment | Involves paying the interest periodically during the loan term and repaying the full principal amount as one large payment at the end. |

## Additional Payment

Users can enter values for recurring payments or for a single additional payment under the Amortization, Step-Up, and Step-Down repayment options. Calculate the impact of additional payments on the loan term or EMI that's payable by the customer. Click Calculate and view the calculated savings and tenure estimates.

![Additional Payment UI screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/digital_lending_india/fsc_admin_lending_additional_payment.png)

#### See Also

- [Loan Calculator for Digital Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_loan_calculator_overview.htm&language=en_US)
- [Set Up the Loan Calculator](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_loan_calculator_setup.htm&language=en_US)