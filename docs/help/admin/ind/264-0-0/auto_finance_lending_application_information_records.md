---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 173fa44f910db5f06738cf11580494debd9626694a779f6719ed9f34b76ff5fd
title: How Is Application Intake Information Represented In Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_lending_application_information_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_application_information_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 678b0497099279ed5eaeb9292f4825999e8989605c8c838fb4ea0611796ce8ce
description: Learn how different financial records are created during a loan or lease application intake process in Automotive Cloud. When a customer submits an application or an agent submits an application on behalf of the customer, the information is stored in multiple records that the underwriter refers to during the decisioning process.
products:
  - Automotive
release: "264"
---
# How Is Application Intake Information Represented In Automotive Cloud

Learn how different financial records are created during a loan or lease application intake process in Automotive Cloud. When a customer submits an application or an agent submits an application on behalf of the customer, the information is stored in multiple records that the underwriter refers to during the decisioning process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

## Party Profile

Personal details specified by the applicant are stored in the Party Profile record. Key information captured from the intake form includes:

- First Name
- Last Name
- Middle Name
- Primary Email
- Primary Phone
- Taxpayer Identification Type
- Taxpayer Identification Number
- Date of Birth
- Nationality

You can capture other details such as Gender, Domicile Country, or Resident Type based on your requirements. See [Party Profile](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_partyprofile.htm) for details.

## Party Credit Profile

When applicants provide consent for a credit check on the Allow Soft Credit Check page of the intake form, the details are captured in the Party Profile record. Key information captured from the intake form includes :

- Credit Bureau Name
- Credit Score
- Credit Score Date

You can capture other details such as Total Exposure Amount based on your requirements. See [Party Credit Profile](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_partycreditprofile.htm) for details.

## Party Income

Expense details specified by the applicant are stored in the Party Expense record. Key information captured from the intake form includes:

- Income Type
- Income Amount
- Income Source
- Income Frequency

See [Party Income](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_partyincome.htm) for details.

## Party Expense

Expense details specified by the applicant are stored in the Party Expense record. Key information captured from the intake form includes:

- Expense Type
- Expense Amount
- Expense Frequency

See [Party Expense](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_partyexpense.htm) for details.

## Person Employment

Employment details specified by the applicant are stored in the Person Employment record. Key information captured from the intake form includes:

- Occupation
- Employment Type
- Employer Name
- Employment Start Date
- Employment End Date

You can capture other details such as Employer Country, Employer Contact Number, and more based on your requirements. See [Person Employment](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_personemployment.htm) for details.

## Applicant

Personal details specified by the applicant are stored in the Applicant record. For each applicant, a separate record is created based on the role of the applicant, such as Primary applicant, co-applicant, co-signer, or guarantor. Key information captured from the intake form includes :

- First Name
- Last Name
- Middle Name
- Primary Email
- Primary Phone
- Salutation

See [Applicant](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_applicant.htm) for details.

## Application Form Product

Finance details specified by the applicant are stored in the Application Form Product record. Depending on the products you set up in Product Catalog Management such as Automotive Loan or Automotive Lease, a record is created. Key information captured from the intake form includes :

- Product
- Down Payment
- Requested Term
- Requested Monthly Payment
- Requested Amount

You can also capture additional information such as Disbursement Method, Total Brand Owned Item Amount, Total Vendor Owned Item Amount, and Ownership Type. See [Application Form Product](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_applicationformproduct.htm) for details.

## Application Form Seller Item

Vehicle details specified by the applicant and the preferred dealer selected by the applicant are stored in the Application Form Seller Item record. If you customize the intake process to allow multiple products to be financed via a single application, each item is represented as a seller item, such as batteries or electric chargers with vehicles. Key information captured from the intake form includes :

- Make Name
- Model Name
- Intended Use
- Vehicle Identification Number
- Item Condition
- Mileage
- Trim
- Seller

You can also capture additional information such as Disbursement Method, Total Brand Owned Item Amount, Total Vendor Owned Item Amount, and Ownership Type. See [Application Form Seller Item](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_applicationformselleritem.htm) for details.