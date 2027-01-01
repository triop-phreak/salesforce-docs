---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81e5315d323e659fdf2c349fbba83fcd0a5c82054f1dd917f32a0415a216a020
title: Electronic Verification Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_electronic_request_and_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_electronic_request_and_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85225f857a451c2c4e0fbad620cfabe4edfd4ada234d3047f17428f3ee928fa6
description: Reduce the time it takes your representatives to connect with payors by using an electronic benefits verification request. This request automates the verification process through electronic exchange of coverage information with payors through clearing houses.
products:
  - Life Sciences
release: "264"
---
# Electronic Verification Request

Reduce the time it takes your representatives to connect with payors by using an electronic benefits verification request. This request automates the verification process through electronic exchange of coverage information with payors through clearing houses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

Use pharmacy benefits verification to integrate your Salesforce org with clearing houses or payors by using integration with MuleSoft. The integration happens through Patient Services Benefits Application, a MuleSoft outbound application. When your representative initiates an electronic verification request, an FHIR (Fast Healthcare Interoperability Resources) compliant RTPBC (Real-Time Pharmacy Benefit Check) Request is sent to a third-party clearing house through MuleSoft. Similarly, the clearing house sends the FHIR compliant RTPBC Claim Response to Salesforce org through MuleSoft.

- **[Built-In MuleSoft Integration for Electronic Verification](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_mulesoft_outbound_application.htm&release=264.0.0&type=5)**  
    Integrate Health and Life Sciences Cloud with third-party clearing houses by using FHIR-CARIN and NCPDP aligned verification requests, industry-specific APIs, and integration application deployed on MuleSoft. Use this integration to accelerate the end-to-end benefits verification process.
- **[Set Up Electronic Verification Request](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_electronic_verification_setup.htm&release=264.0.0&type=5)**  
    Set up electronic verification request for your reps to verify patient's benefits electronically by using External Client app, MuleSoft integration, and Integration Defintions.
- **[Electronic Verification Scenarios](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_electronic_verification_scenarios.htm&release=264.0.0&type=5)**  
    Explore the different scenarios that occur when your representative raises an electronic verification request. Also, understand the different scenarios of failure and their resolution.