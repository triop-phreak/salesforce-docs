---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 946271b42d472e6476b7d280642ba2b610107cca3391ce150a593f8bc0d0c980
title: Complaint Intake for Investigative Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_complaint_intake_judicial_investigative_cases.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_complaint_intake_judicial_investigative_cases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c39ff8d545657bff55192ef9408316535cdd8fd96b4094d6b768747614111a29
description: Enable constituents and their legal representatives to easily file complaints for investigative cases from your benefit assistance portal.
products:
  - Public Sector
release: "264"
---
# Complaint Intake for Investigative Cases

Enable constituents and their legal representatives to easily file complaints for investigative cases from your benefit assistance portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

When you enable case proceedings in Public Sector, an easy-to-use complaint form and other investigative case management–related pages are automatically available on your benefit assistance portal.

The complaint form uses the CaseProceeding/ComplaintIntake Omniscript, which in turn uses a Discovery Framework sample template to capture complaint information. The Discovery Framework sample template, Public Sector Justice and Investigative Case Management, includes some assessment questions and these Omniscripts:

CaseProceeding/RCVDetails

Captures the details of the regulatory codes that are relevant to the complaint.

CaseProceeding/ParticipantDetails

Captures the details of the participant, such as role, first name, and last name.

CaseProceeding/Allegations

Captures the details of the allegation, such as date, location, and description.

When a constituent submits a complaint on the portal, Public Sector automatically creates these records:

- Public complaint, which stores the complaint information such as incident and reporter details.
- Assessment question responses, which store regulatory codes, allegations, and participant details from the complaint.
- Custody item relations, which store the digital evidence files for the complaint.

- **[Prerequisites for Investigative Case Management Complaint Intake](https://help.salesforce.com/s/articleView?id=ind.psc_complaint_judicial_investigative_cases_prerequisites.htm&release=264.0.0&type=5)**  
    Before you set up complaint intake for investigative cases, complete the prerequisites.
- **[Set Up Complaint Intake for Investigative Case Management](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_complaint_intake_justice_investigative_cases.htm&release=264.0.0&type=5)**  
    Deploy the Discovery Framework sample template and activate the Complaint Intake and other required Omniscripts.