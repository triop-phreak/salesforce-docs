---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10a36ff65e98158513218c6fcce4a1dfa3a729d478ac1e0d60574624dd728363
title: Plan and Prepare for Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_plan_and_prepare.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_plan_and_prepare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: effc95a42209b6cbecd5b87027ea79b0b8701475100914fbea103362cc510be4
description: Now that you’ve learned what Health Cloud does, let’s walk you through some key concepts before you begin your implementation. Learning about how Health Cloud models data and its users will help you optimize your implementation to the needs of your organization.
products:
  - Health
release: "264"
---
# Plan and Prepare for Health Cloud

Now that you’ve learned what Health Cloud does, let’s walk you through some key concepts before you begin your implementation. Learning about how Health Cloud models data and its users will help you optimize your implementation to the needs of your organization.

- **[Types of People in Health Cloud](https://help.salesforce.com/s/articleView?id=ind.admin_patient_records.htm&release=264.0.0&type=5)**  
    At its core, healthcare is focused on patients or members. But every patient or member is surrounded by a team of people who support them. Health Cloud provides a 360-degree view of the patient or member that includes their primary care physician, additional care team members such as physical therapists and family members, and even medical supply companies.
- **[The Clinical Data Model and FHIR](https://help.salesforce.com/s/articleView?id=ind.admin_clinical_data_model_fhir.htm&release=264.0.0&type=5)**  
    The clinical data model is built to align with the Fast Healthcare Interoperability Resources (FHIR) specification, which is an open API standard for the exchange of healthcare information. The FHIR standard is defined by Health Level 7 (HL7), the organization that also defined the HL7 messaging standard.
- **[Supporting Clinical Data in Health Cloud](https://help.salesforce.com/s/articleView?id=ind.admin_clinical_data_model.htm&release=264.0.0&type=5)**  
    Clinical data that comes from EHR or other clinical systems is critical to the planning, execution, and management of coordinated care plans for patients. Clinical data can be integrated with Salesforce using several standard APIs to map messages from EHR systems into Health Cloud objects and fields.
- **[Code Sets and Code Set Bundles](https://help.salesforce.com/s/articleView?id=ind.code_sets_and_code_set_bundles.htm&release=264.0.0&type=5)**  
    Having accurate information and standardized definitions is vital for the healthcare industry. For example, a patient who is transferred from one provider to another faces serious consequences if both providers differ in their interpretation of the patient’s data. To avoid this scenario, the healthcare industry uses terminology systems that standardize the definitions of various situations and clinical data. These systems consist of subunits that the industry terms Coding, Codeable Concept, and Value Set.