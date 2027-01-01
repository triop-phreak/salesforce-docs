---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b98f69466e9ed3e6dbe30be65b578af2a34d25d9dd948c1197beb12c02c443f
title: Health Cloud Risk Scoring Data Tables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_wave_risk_scoring_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_wave_risk_scoring_tables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c7875fe48117b171025021491bcb83547b5b8804b63eb0c4ded8bf4c66da1a8
description: Several Health Cloud tables hold the information that is used to aggregate and calculate patient data. Once calculated, this information appears in CRM Analytics dashboards so that your company can make informed care decisions.
products:
  - Health
release: "264"
---
# Health Cloud Risk Scoring Data Tables

Several Health Cloud tables hold the information that is used to aggregate and calculate patient data. Once calculated, this information appears in CRM Analytics dashboards so that your company can make informed care decisions.

Health Cloud delivers tables that store the data used to calculate patient risk scores.

- Risk Score Medicaid Interactions: Disease interaction scores and originally disabled interactions for patients who are enrolled in both Medicare and Medicaid.
- Risk Score Disease Interaction: Disease interactions used to calculate risk scores.
- Risk Score HCC Code: Mappings between HCC codes and risk scores.
- Risk Score Age Band New Enrollee: Mapping used to calculate risk score for age groups of patients who are newly enrolled in Medicare. For example, patients who are between 35–44 years old and patients who are 60–64 are in two different age bands.
- Risk Score Age Band Continued Enrollee: Mappings used to calculate risk score for age groups for patients who have been enrolled in Medicare for more than a year. For example, patients who are between 35–44 years old and patients who are 60–64 are in two different age bands.

- **[Manage Mappings Between Conditions and HCC Codes](https://help.salesforce.com/s/articleView?id=ind.admin_condition_hhc_mapping.htm&release=264.0.0&type=5)**  
    Salesforce provides the most current mappings between International Classification of Diseases (ICD) and Hierarchical Condition Category (HCC) codes. These codes are used to calculate patient risk for the Analytics for Health Cloud: Risk Scoring app. You can add or edit these mappings, but doing so can affect the accuracy of your results.
- **[Manage Programs](https://help.salesforce.com/s/articleView?id=ind.admin_program_create.htm&release=264.0.0&type=5)**  
    Use the Programs tab to manage the relevant data about the programs a patient or member participates in that are tracked or monitored in Health Cloud.
- **[Manage Program-Patient Affiliations](https://help.salesforce.com/s/articleView?id=ind.admin_program_patient_affiliation.htm&release=264.0.0&type=5)**  
    Manage the associations between patients and the programs they’re enrolled in. This record can also link a person with the providers who care for them within their enrolled programs. Implement a custom integration or use Data Loader to import historical medical records from the EHR system. Then map the imported data to the fields that appear in this tab.
- **[View Program Patient Summary Information](https://help.salesforce.com/s/articleView?id=ind.admin_program_patient_summary.htm&release=264.0.0&type=5)**  
    View a patient’s risk score and other summary information about the patient and affiliated programs using CRM Analytics dashboards. The person's risk score, along with demographic information such as age, gender, disability status, conditions, Medicaid eligibility, HCC codes, and other items appears in the dashboard.
- **[Manage Provider Information](https://help.salesforce.com/s/articleView?id=ind.admin_provider.htm&release=264.0.0&type=5)**  
    Manage the current healthcare provider names based on information from the EHR Practitioner object, or related contact and user records.
- **[Manage Procedures](https://help.salesforce.com/s/articleView?id=ind.admin_procedure_create.htm&release=264.0.0&type=5)**  
    Use the EHR Procedures tab to manage the relevant data about the medical procedures a patient or member undergoes that are tracked or monitored in Health Cloud.
- **[Manage Procedure Performer Records](https://help.salesforce.com/s/articleView?id=ind.admin_procedure_performer_create.htm&release=264.0.0&type=5)**  
    Use the Procedure Performer tab to manage the relevant data about the practitioners who perform a procedure on a patient or member.
- **[Manage Procedure Requests](https://help.salesforce.com/s/articleView?id=ind.admin_procedure_request_create.htm&release=264.0.0&type=5)**  
    Use the EHR Procedure Requests tab to manage the relevant data about requests for a patient or member to undergo a medical procedure.