---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c48886fa321303f87c18cb77b510a4c1412673e2f3a063834336388daf7f4c22
title: Data Management for Pharmacy Benefits Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_manage_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_manage_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21ba22ce2487d332806339a5196161e68bc4c252d72726e131424e1d48db123d
description: To help your users get the most out of the Pharmacy Benefits Verification, configure your org with the necessary data. For patients, admins must set up the data that’s automatically populated in the guided flow. For pharmacies, purchaser plans, member plans, products, care program, and related objects, admins must set up the data that’s further used in creating the verification request.
products:
  - Life Sciences
release: "264"
---
# Data Management for Pharmacy Benefits Verification

To help your users get the most out of the Pharmacy Benefits Verification, configure your org with the necessary data. For patients, admins must set up the data that’s automatically populated in the guided flow. For pharmacies, purchaser plans, member plans, products, care program, and related objects, admins must set up the data that’s further used in creating the verification request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

- **[Add a Patient, Identifier, Contact Point Phone, Contact Point Email, and Contact Point Address](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_add_person_account_identifier.htm&release=264.0.0&type=5)**  
    In pharmacy benefits verification, patients are represented as a person account. Create a person account to represent the patient, its identifier, contact point phone, contact point email , and contact point address. Identifiers are required for each patient to get their patient ID.
- **[Add a Practitioner, Identifier, and Healthcare Provider NPI](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_add_practitioner_identififer_healthcareprovider_npi.htm&release=264.0.0&type=5)**  
    In the Health and Life Sciences industry, practitioners play a critical role by providing essential healthcare to patients. In a pharmacy benefits verification request, patient services representatives provide the name and an ID of the practitioner who takes care of patients. Pharmacy Benefits Verification uses a numeric ID to specify a practitioner. In the US, this ID is the National Provider Identifier (NPI), but you can substitute the ID used in your country or region.
- **[Add a Payor, Identifier, Contact Point Phone, Contact Point Email and Contact Point Address](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_add_payor.htm&release=264.0.0&type=5)**  
    In pharmacy benefits verification, payors are represented as a business account. Create a business account to represent the payor, its identifier, contact point phone, contact point email, and contact point address. Identifiers are required for each payor to get their payor ID.
- **[Add a Pharmacy, and Identifier](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_setup_pharmacy_data.htm&release=264.0.0&type=5)**  
    Pharmacies provide patient access to essential medications and healthcare products. In the pharmacy benefits verification request, agents provide the preferred pharmacy name that the pharmacy benefits must be verified for. Pharmacy Benefits Verification uses a numeric ID to specify a pharmacy.
- **[Add a Purchaser Plan](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_add_purchaser_plan.htm&release=264.0.0&type=5)**  
    Create a payer plan that a purchaser makes available to its members and the dependents of the members.
- **[Add a Member Plan and Identifier](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_add_member_plan.htm&release=264.0.0&type=5)**  
    Create a member plan to represent the details of the insurance coverage for a member or a subscriber.
- **[Add a Product, Code Set, and Code Set Bundle](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_add_product.htm&release=264.0.0&type=5)**  
    Pharmacy Benefits Verification uses Product as a base object to represent the drug or medicine that’s prescribed to the patient. Representataives verify the pharmacy benefits for each drug prescribed to the patient.
- **[Addition of Care Program and Related Records](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_verify_care_program_data.htm&release=264.0.0&type=5)**  
    Pharmacy Benefits Verification uses care program as the backbone of its operation. At its core, pharmacy benefits verification uses care programs, care program enrollees, and care program products.