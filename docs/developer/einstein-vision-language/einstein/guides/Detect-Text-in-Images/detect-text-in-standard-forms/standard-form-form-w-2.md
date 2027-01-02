---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb87190be1b4cd032e8c6e705f95f605e03ad7bc68fa19f9d9e24c2964d77422
title: Form W-2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-vision-language/einstein/guides/Detect-Text-in-Images/detect-text-in-standard-forms/standard-form-form-w-2.md
canonical_url: https://developer.salesforce.com/docs/analytics/einstein-vision-language/guide/standard-form-form-w-2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f60d64bfc15f077de942fc7fa21d672a8c288656b29a4c3910eab4efba3751ef
products:
  - Salesforce Platform
---

# Form W-2

This table lists the entities returned by the OCR model for Form W-2.

| Entity name                           | Form key                                 |
| ------------------------------------- | ---------------------------------------- |
| `a_employee_social_security_number`   | a Employee's social security number      |
| `b_employer_identification_number`    | b Employer identification number (EIN)   |
| `c_employer_name_address_and_zipcode` | c Employer's name, address, and ZIP code |
| `d_control_number`                    | d Control number                         |
| `e_employee_first_name_and_initial`   | e Employee’s first name and initial      |
| `last_name`                           | Last name                                |
| `suff`                                | Suff.                                    |
| `f_employee_address_and_zipcode`      | f Employee’s address and ZIP code        |
| `1_wages_tips_other_compensation`     | 1 Wages, tips, other compensation        |
| `2_federal_income_tax_withheld`       | `2 Federal income tax withheld`          |
| `3_social_security_wages`             | 3 Social security wages                  |
| `4_social_security_tax_withheld`      | 4 Social security tax withheld           |
| `5_medicare_wages_and_tips`           | 5 Medicare wages and tips                |
| `6_medicare_tax_withheld`             | 6 Medicare tax withheld                  |
| `7_social_security_tips`              | 7 Social security tips                   |
| `8_allocated_tips`                    | 8 Allocated tips                         |
| `9_verification_code`                 | 9 Verification code                      |
| `10_dependent_care_benefits`          | 10 Dependent care benefits               |
| `11_nonqualified_plans`               | 11 Nonqualified plans                    |
| `12a_see_instructions_for_box_12`     | 12a See instructions for box 12          |
| `12b`                                 | 12b                                      |
| `14_other`                            | 14 Other                                 |
| `12c`                                 | 12c                                      |
| `12d`                                 | 12d                                      |
| `15_state`                            | 15 State                                 |
| `employer_state_id_number`            | Employer's state ID number               |
| `16_state_wages_tips_etc`             | 16 State wages, tips, etc.               |
| `17_state_income_tax`                 | 17 State income tax                      |
| `18_local_wages_tips_etc`             | 18 Local wages, tips, etc.               |
| `19_local_income_tax`                 | 19 Local income tax                      |
| `20_locality_name`                    | 20 Locality name                         |
