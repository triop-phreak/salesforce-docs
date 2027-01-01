---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be68fee2a04671c61c096897bf94aa5568866d87e7c9928ba491f931b4ffd131
title: Set Up Pharmacy Benefits Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f19e36bd2388f3773ddc07144833ffc643859196a92313e1785deeaed839bc8e
description: Gain quick access to patient care and verify benefit coverage details. Patient services representatives can use a streamlined process to assist patients in getting an accurate summary of their pharmacy benefits. Representatives can use a guided flow to initiate a verification request to payers and receive a response for pharmacy coverage details, including coverage status, co-pay, co-insurance, and deductibles.
products:
  - Life Sciences
release: "264"
---
# Set Up Pharmacy Benefits Verification

Gain quick access to patient care and verify benefit coverage details. Patient services representatives can use a streamlined process to assist patients in getting an accurate summary of their pharmacy benefits. Representatives can use a guided flow to initiate a verification request to payers and receive a response for pharmacy coverage details, including coverage status, co-pay, co-insurance, and deductibles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

Pharmacy benefits verification plays a crucial role in patient services programs. Verifying patients' benefits is key to improving patient drug access and adherence, and enhances patient outcomes, especially for chronic illnesses. Drug manufacturers, providers, and pharmacies can use the process to promptly prescribe and administer the right medication to patients.

The process of checking real-time pharmacy benefits involves:

## Pharmacy Benefits Verification Request

Representatives can use a guided flow to seamlessly verify pharmacy coverage benefits by initiating a verification request for clearing houses or payors. Pharmacy Benefits Verification supports two types of verification requests.

- Electronic Verification Request
- Manual Verification Request

The verification request includes information about the patient, practitioner, drug, and pharmacy. Each request is created for a single member plan, and representatives can generate multiple requests for different drugs under any member plan available for a patient. If the member plan isn’t created for the patient, representatives can easily create member plans directly from a care program enrollee record page.

## Pharmacy Benefits Verification Response

For a manual verification request, representatives can manually connect with payors or clearing houses to get detailed coverage information, including coverage status, co-pay, co-insurance, and deductibles. However, for electronic verification requests, Salesforce integrates with the third-party clearing houses or payors through MuleSoft. The clearing houses then further connect with the payors and get the patients' benefit details. This immediate access to accurate benefit summaries helps representatives generate and share benefit packages with patients.

## Generate Call Script and Benefit Summary with Einstein Generative AI

To accelerate the verification of pharmacy benefits, representatives can generate an AI-powered call script. This call script includes all the missing coverage fields and plays a key role in getting missing information from payors. Additionally, representatives can also generate a concise summary of the patients’ pharmacy benefits.

- **[Pharmacy Benefits Verification Data Model](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_data_model.htm&release=264.0.0&type=5)**  
    Pharmacy Benefits Verification uses a data model that’s FHIR-CARIN and NCPDP aligned to store the data and make the data model interoperable.
- **[Org Setup for Pharmacy Benefits Verification](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_get_your_org_ready.htm&release=264.0.0&type=5)**  
    Before you use Pharmacy Benefits Verification, you must prepare your org by completing tasks such as assigning permission sets to your users, configuring setup entities, enabling history tracking, and adding picklist values to certain objects.
- **[Benefits Verification Requests](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_understanding_requests.htm&release=264.0.0&type=5)**  
    Understand the two types of pharmacy benefits verification requests that your representative can create to verify patients' benefits details.
- **[Data Management for Pharmacy Benefits Verification](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_manage_data.htm&release=264.0.0&type=5)**  
    To help your users get the most out of the Pharmacy Benefits Verification, configure your org with the necessary data. For patients, admins must set up the data that’s automatically populated in the guided flow. For pharmacies, purchaser plans, member plans, products, care program, and related objects, admins must set up the data that’s further used in creating the verification request.
- **[Add Pharmacy Benefits Verification to the Care Program Enrollee Record Page](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_add_flexcard_to_care_program_enrollee_record_page.htm&release=264.0.0&type=5)**  
    Enable case managers to verify the pharmacy benefits coverage details by adding the `PharmacyBenefitsVerification` Flexcard to the Care Program Enrollee record page.
- **[Pharmacy Benefits Reverification](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_reverification.htm&release=264.0.0&type=5)**  
    Use Pharmacy Benefits Reverification to periodically check a patient's eligibility for pharmacy benefits under their health insurance. Reverification ensures that patients continue to get the right coverage for their prescription medications without any breaks.
- **[Set Up Pharmacy Benefits Verification Flows](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_set_up_flows.htm&release=264.0.0&type=5)**  
    Enable your patient service representatives to initiate an electronic verification request on behalf of a care program enrollee. Learn how the salesforce flow updates an electronic verification request status to time out. Understand the prerequisites before making any customizations to this flow.
- **[Einstein Generative AI for Pharmacy Benefits Verification](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_using_ai.htm&release=264.0.0&type=5)**  
    Harness the power of Einstein generative AI to streamline patient services rep's daily tasks. Pharmacy Benefits Verification uses Einstein generative AI-based flows to generate a call script and a benefits summary.
- **[Use Pharmacy Benefits Verification](https://help.salesforce.com/s/articleView?id=ind.lsc_pharmacy_benefits_verification.htm&release=264.0.0&type=5)**  
    Pharmacy Benefits Verification improves patient access and adherence to care by helping representatives to start the patient’s medication early. Help caregivers and patients reduce the time and effort required to determine the covered pharmacy benefits. Patient services representatives can assist patients by getting a clear picture of their pharmacy benefits coverage such as co-pay, co-insurance, and other coverage details. They can also generate a concise summary of patient’s pharmacy benefit details using Einstein’s Generative AI auto-launched flows.