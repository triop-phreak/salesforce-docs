---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09dda6ca160b910956e7b2c2aa8ab27410ee9fbc8979d7f4a414fbe500b52bbb
title: Agentforce for Provider Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_cs_agentforce_for_contact_center.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_cs_agentforce_for_contact_center.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08e0be5768121602bf69683ea3d790ad3021e2832372aa70a1e0bfef0047008d
description: Leverage Agentforce to optimize every patient interaction and enable faster resolution of patient queries and service requests. Deliver personalized support with real-time access to patient data, including medical histories, treatment plans, and real-time eligibility and benefit details, on a unified interface. Boost operational efficiency and ensure data accuracy as Agentforce integrates external EMR systems, simplifies patient registration, and creates or updates patient-related clinical and administrative data, all while maintaining strict healthcare compliance.
products:
  - Health
release: "264"
---
# Agentforce for Provider Contact Center

Leverage Agentforce to optimize every patient interaction and enable faster resolution of patient queries and service requests. Deliver personalized support with real-time access to patient data, including medical histories, treatment plans, and real-time eligibility and benefit details, on a unified interface. Boost operational efficiency and ensure data accuracy as Agentforce integrates external EMR systems, simplifies patient registration, and creates or updates patient-related clinical and administrative data, all while maintaining strict healthcare compliance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud, Universal Credit Metering, and Agentforce Employee Agent Add-on licenses</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note The agent uses public FHIR APIs to retrieve patient data in real time, including demographic data, clinical records such as prescriptions, lab results, health conditions, procedures, referrals, and care plans, and administrative data such as visit encounters, coverage, and eligibility and benefit details from any certified EMR such as Epic, Oracle Cerner, and AthenaHealth. Data retrieval has been tested in the publicly available sandbox environments of these EMRs.

The agent leverages a pre-packaged [MuleSoft API](https://anypoint.mulesoft.com/exchange/org.mule.examples/generic-system-app/) to interact with these FHIR endpoints. To enable the integration, provide the EMR-specific FHIR base URLs and credentials outlined on the [MuleSoft setup](https://www.mulesoft.com/exchange/org.mule.examples/generic-system-app/minor/1.3/pages/hb1-pmy/Setup/) page.

- **[Set Up Agentforce for Provider Contact Center](https://help.salesforce.com/s/articleView?id=ind.hc_admin_cs_set_up_agentforce_for_contact_center.htm&release=264.0.0&type=5)**  
    To help contact center reps deliver efficient patient interactions by using Agentforce, enable the required settings and set up Agentforce for Provider Contact Center.
- **[Use Agentforce for Provider Contact Center](https://help.salesforce.com/s/articleView?id=ind.hc_user_contact_center_agentforce.htm&release=264.0.0&type=5)**  
    Enhance the patient experience and expedite query resolution with Agentforce. Offer tailored support through immediate access to medical records, treatment plans, and real-time eligibility and benefit details, all in a single interface. Boost operational efficiency and ensure data accuracy as Agentforce connects with external EMR systems, simplifies patient registration, and creates or updates patient-related clinical and administrative data, while upholding stringent healthcare compliance.