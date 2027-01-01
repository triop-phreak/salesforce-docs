---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b8c2b6a5b6277499c63adabceab80e9324e0d8e50cdaed1750b7d30e4c3f807
title: Convert Leads to Patients (Managed Package Feature)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_lead_to_patient_setup_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_lead_to_patient_setup_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e10ddf810e0fe512bff1e47a1c7c80c1d20f36f20f82847070744e4cb032fc1
description: Your company can use existing Salesforce Lead records to create the Patient records that are used in Health Cloud.
products:
  - Health
release: "264"
---
# Convert Leads to Patients (Managed Package Feature)

Your company can use existing Salesforce Lead records to create the Patient records that are used in Health Cloud.

A lead record represents a person who isn't yet a patient in Health Cloud, but has shown interest by making an inquiry or requesting an appointment. When you convert a lead record to a patient, the converted patient record is always a person account. You can turn existing Salesforce leads into patients using Health Cloud’s custom fields on the Lead object. These additional fields capture important patient information, like a person’s medical record number and the name of the patient’s care coordinator. If you have to enter a person, and you’re not sure if they’re a patient or not, enter them as a lead. You can later qualify the lead as a patient and convert them into a person account.

Install the HealthCloudExtensions unmanaged package to install the Health Cloud conversion process or create your own conversion process. Either way, make sure to add the Convert to Patient button to the Leads list view so that care coordinators can convert lead records to patient records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note The Convert To Patient process that's installed with the HealthCloudExtensions unmanaged package uses the Source System ID and Medical Record Number fields for duplicate checking. If the lead being converted has a Source System ID or Medical Record Number that matches an existing account, the lead is flagged as a duplicate and not converted.

- **[Map Your Custom Lead Fields](https://help.salesforce.com/s/articleView?id=ind.hc_admin_lead_patient_field_mappings.htm&release=264.0.0&type=5)**  
    If you have custom lead fields, map them to fields on account, contact, or opportunity to make them available in Health Cloud after lead conversion.
- **[Manage the Conversion of Lead Record Types](https://help.salesforce.com/s/articleView?id=ind.hc_admin_manage_lead_record_type.htm&release=264.0.0&type=5)**  
    When you convert lead records, use the Individual Record Type Mapper to specify which record types are converted to patients and which are converted to other record types.
- **[Map Person Accounts in Health Cloud](https://help.salesforce.com/s/articleView?id=ind.admin_map_person_accounts.htm&release=264.0.0&type=5)**  
    If you’ve installed the Health Cloud managed package and enabled person accounts, configure a default mapping record to create patients or members in Health Cloud.
- **[Customize the Leads List View for Patient Conversion](https://help.salesforce.com/s/articleView?id=ind.hc_admin_lead_patient_setup.htm&release=264.0.0&type=5)**  
    Add the Convert to Patient button to the Leads list view so that care coordinators can convert lead records to patients in Health Cloud.
- **[Use Flow Builder to Convert Leads to Patients](https://help.salesforce.com/s/articleView?id=ind.hc_admin_process_builder.htm&release=264.0.0&type=5)**  
    Enable care coordinators to convert leads to patient records within Health Cloud by setting up a simple conversion process in Flow Builder.
- **[Create Patients from Leads](https://help.salesforce.com/s/articleView?id=ind.convert_lead_to_patient.htm&release=264.0.0&type=5)**  
    Create patients from leads that are already in Salesforce.