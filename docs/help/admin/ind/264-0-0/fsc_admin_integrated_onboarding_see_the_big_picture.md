---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a7519fd31278fc0e5e751000c6e3767f586d2106b23f1fe24d32ce0c7596e80
title: "Integrated Onboarding: See the Big Picture"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_integrated_onboarding_see_the_big_picture.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_integrated_onboarding_see_the_big_picture.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56848c3ab86db6a8c3ac1862f836c91ca018b38e5b7d1b01a7242d8a38dd0208
description: Visualize how the prebuilt sample app for Integrated Onboarding streamlines the customer onboarding process.
products:
  - Financial Services
release: "264"
---
# Integrated Onboarding: See the Big Picture

Visualize how the prebuilt sample app for Integrated Onboarding streamlines the customer onboarding process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

## Convert Lead to Opportunity

To initiate the onboarding process, create a lead record for an applicant, and then convert the lead to an opportunity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

![Integrated Onboarding See the Big Picture](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/integrated_onboarding/fsc_admin_onboarding_big_picture.png)

1. When you convert a lead to an opportunity, the app triggers a Flow that creates two records:
    1. Application Form: This record stores the submitted application details, including information from the lead.
    2. FlowOrchestrationInstaRelaObj: This record tracks the orchestration process and the application form involved.
2. The Process an Application Form to Onboard a New Applicant Flow Orchestration starts, using the application form as a reference.
3. The Process an Application Form to Onboard a New Applicant Flow Orchestration creates three new records:
    1. Applicant: Holds information about the individual being onboarded.
    2. Party Profile: Stores applicant details for identity checks, risk assessment, and so on.
    3. Assessment: Captures the assessment results.
4. Wait for Party Profile Processing
    
    The onboarding Flow Orchestration, Process an Application Form to Onboard a New Applicant pauses, waiting for the party profile record to be processed.
5. When a Party Profile record is created, another FlowOrchestrationInstaRelaObj record that references the party profile record is also created. Creating the FlowOrchestrationInstaRelaObj record for the party profile, triggers the Process a Party Profile to Onboard a New Applicant Flow Orchestration.
6. The Process a Party Profile to Onboard a New Applicant Flow Orchestration performs identity verification, risk assessment, and screening checks.
7. Further Steps
    
    The process continues based on the verification and checks results.