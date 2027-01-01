---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47ba66c660dd9736bd1cd6eb4cf2f36dbc0c1678dc7099e20edd563de8bdfec5
title: Capture Data by Using Forms in the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_data_capture_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_data_capture_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b0fdae0f7b73c0ff2d14c7e9d340e8b37ce80dd790b5faced7f5b92572ed0d5
description: Data Capture creates dynamic forms that work online or offline in the Field Service mobile app. Build forms from reusable assessment questions that follow conditional logic, tailoring questions based on how a mobile worker answers earlier questions. With auto-save, mobile workers can navigate away from a form, and even close the app, without losing their work.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Capture Data by Using Forms in the Field Service Mobile App

Data Capture creates dynamic forms that work online or offline in the Field Service mobile app. Build forms from reusable assessment questions that follow conditional logic, tailoring questions based on how a mobile worker answers earlier questions. With auto-save, mobile workers can navigate away from a form, and even close the app, without losing their work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in orgs where Field Service and Discovery Framework are enabled.</td></tr></tbody></table>

Build forms with the Data Capture Flow process type in Flow Builder, and mobile workers open them as forms in the Field Service mobile app. From safety protocols to environmental assessments to regulatory inspections, Data Capture tailors forms to match the task, so mobile workers get the job done faster.

Data Capture is specifically for visits. Mobile workers open forms from a visit to capture consistent, structured information during their fieldwork.

This documentation covers only how to create question-type forms, which are built from Discovery Framework assessment questions. To build standard Data Capture forms from screen components, such as address, signature, and image components, see [Data Capture for Field Service Mobile](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_about.htm&type=5&language=en_US).

## Reusable Questions

A Data Capture form is built from Discovery Framework assessment questions instead of individual screen components. You define each question once, version it, and reuse it across forms. Because the questions are structured and versioned, responses stay consistent across visits and remain auditable over time.

## Data Capture for Field Inspections

Use Data Capture to complete compliance checks in the field, even in areas with poor or no connectivity. Mobile workers open an inspection form during a visit, answer questions offline, and view the regulatory codes associated with each question.

When a mobile worker records a noncompliant response and submits the form, Data Capture creates a Regulatory Code Violation record for each associated regulatory code. A single question can generate several violations. Reference data, such as regulatory codes, is primed for offline use with Briefcase Builder. See [Regulatory Compliance and Automated Violations](https://help.salesforce.com/s/articleView?id=service.wfs_df_data_capture_regulatory_compliance.htm&release=264.0.0&type=5 "For regulatory inspections, Data Capture forms check work against regulatory codes, capture a compliance status for each question, and generate Regulatory Code Violation records automatically when a response is noncompliant.").

## Offline-First Forms

Data Capture relies on Briefcase Builder to prime records for offline use. Mobile workers often work at sites with poor or no connectivity, so prime the assessment questions and reference data, such as regulatory codes, before a visit. Mobile workers complete forms offline, and the responses sync when the device reconnects. See [Briefcase Builder](https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_overview.htm&type=5&language=en_US).

- **[Assign Data Capture Permissions to Mobile Workers](https://help.salesforce.com/s/articleView?id=service.wfs_data_capture_assign_permissions.htm&release=264.0.0&type=5)**  
    Give mobile workers access to Data Capture flows in the Field Service mobile app. Create a permission set that adds the Data Capture permissions, and then assign it to your mobile workers.
- **[Set Up Data Capture in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.wfs_df_data_capture_setup_discovery_framework.htm&release=264.0.0&type=5)**  
    Build Data Capture forms from Discovery Framework assessment questions in Flow Builder. Set up the framework, create assessment questions, build forms, and prime records for offline use.
- **[Build Data Capture Forms with Question Sets](https://help.salesforce.com/s/articleView?id=service.wfs_df_data_capture_build_forms.htm&release=264.0.0&type=5)**  
    Create forms with the Data Capture Flow process type in Flow Builder. Add assessment questions, organize them into sets and categories, set properties and conditional logic, and preview questions without leaving Flow Builder.
- **[Flow Question Types for Data Capture](https://help.salesforce.com/s/articleView?id=service.wfs_df_data_capture_question_types.htm&release=264.0.0&type=5)**  
    Data Capture forms support specific question data types. The data type that you select when you create an assessment question maps to a standard flow screen component.
- **[Associate Data Capture Forms with Visits](https://help.salesforce.com/s/articleView?id=service.wfs_df_forms_with_visit.htm&release=264.0.0&type=5)**  
    Associate Data Capture forms with a visit so that they appear in a Data Capture Form List card in a guided experience and in the visit's Forms related list. Add the Forms related list to the Visit page layout, and then create a form that links the visit to your Data Capture flow.
- **[Access Data Capture Forms During Visits in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.wfs_df_open_forms_with_app.htm&release=264.0.0&type=5)**  
    Mobile workers can open Data Capture forms on a visit from a step in a guided experience in the Field Service mobile app. Learn how the Data Capture Form card and the Data Capture Form List card show forms, and which other launch points are available on a visit.
- **[Considerations for Data Capture](https://help.salesforce.com/s/articleView?id=service.wfs_df_data_capture_considerations.htm&release=264.0.0&type=5)**  
    Before you build Data Capture forms, understand the permissions, offline priming, and staged-data behavior that they require.
- **[Data Capture Limitations and Guidelines](https://help.salesforce.com/s/articleView?id=service.wfs_data_capture_limitations.htm&release=264.0.0&type=5)**  
    Data Capture has limitations and guidelines for offline data operations, performance, high-volume inspections, and permissions.
- **[Assessment Staged Data Records](https://help.salesforce.com/s/articleView?id=service.wfs_df_data_capture_assmt_staged_data_record.htm&release=264.0.0&type=5)**  
    The assessment staged data record holds form responses until they're validated, so you can review and correct errors before the final records are created.
- **[Regulatory Compliance and Automated Violations](https://help.salesforce.com/s/articleView?id=service.wfs_df_data_capture_regulatory_compliance.htm&release=264.0.0&type=5)**  
    For regulatory inspections, Data Capture forms check work against regulatory codes, capture a compliance status for each question, and generate Regulatory Code Violation records automatically when a response is noncompliant.