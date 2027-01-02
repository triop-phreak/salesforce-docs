---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: caa9fa21036ff2a98b33a9d95f04f05f097d195a18dd3dcecd7ab32203d6749b
title: Pay Stub
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-vision-language/einstein/guides/Detect-Text-in-Images/detect-text-in-standard-forms/standard-form-pay-stub.md
canonical_url: https://developer.salesforce.com/docs/analytics/einstein-vision-language/guide/standard-form-pay-stub.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11216d7e6153d4f1da88c9d78bde57bac85fc62df4fc2f723a1f82d8e1bd5ad2
products:
  - Salesforce Platform
---

# Pay Stub

This table lists the entities returned by the OCR model for a pay stub.

The OCR model supports pay stubs with varying layouts.

| Entity name              | Possible form keys                         |
| ------------------------ | ------------------------------------------ |
| `account_name`           |                                            |
| `account_number`         |                                            |
| `allowance`              | Exemptions <br> Allowance                  |
| `bank_name`              |                                            |
| `check_number`           | Check No.                                  |
| `clock_number`           |                                            |
| `company_address`        |                                            |
| `company_name`           |                                            |
| `company_phone_number`   |                                            |
| `current_deductions`     | Current Deductions                         |
| `current_total`          | Current Total <br> Gross Pay               |
| `department_number`      |                                            |
| `employee_address`       |                                            |
| `employee_id`            | Employee ID                                |
| `employee_name`          |                                            |
| `federal_allowance`      |                                            |
| `file_number`            |                                            |
| `local_allowance`        |                                            |
| `marital_status`         |                                            |
| `net_pay`                | Net Pay                                    |
| `pay_amount`             |                                            |
| `pay_date`               | Pay Date                                   |
| `pay_record`             |                                            |
| `pay_to_the_order_of`    |                                            |
| `payroll_number`         |                                            |
| `period_beginning`       |                                            |
| `period_ending`          | Period Ending                              |
| `social_security_number` | Social Security Number <br> Social Sec. ID |
| `state_allowance`        |                                            |
| `ytd_deductions`         | YTD Deductions                             |
| `ytd_gross`              | YTD Gross                                  |
| `ytd_net_pay`            | YTD Net Pay                                |
