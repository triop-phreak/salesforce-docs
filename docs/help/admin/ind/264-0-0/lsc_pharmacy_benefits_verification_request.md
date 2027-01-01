---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9e8c978482d43f5b843dee204ca25de9b8bfdd423d85fc11a8403b5e771c062
title: Pharmacy Benefits Verification Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_pharmacy_benefits_verification_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_pharmacy_benefits_verification_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78370846aeac6f2e939d6dfd1c01066e9af1ea3922bcd0fff89090bdeb1ffeb9
description: You can use a guided flow to initiate a manual or electronic benefits verification request, generate patients’ benefits packages, and furnish a concise summary of the benefits related to the medications prescribed within a care program.
products:
  - Life Sciences
release: "264"
---
# Pharmacy Benefits Verification Request

You can use a guided flow to initiate a manual or electronic benefits verification request, generate patients’ benefits packages, and furnish a concise summary of the benefits related to the medications prescribed within a care program.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

## Manual Verification Request

With manual verification request, you can connect directly with payors to get the patient's benefits details and manually record the coverage details in the benefits summary section.

## Electronic Verification Request

With electronic verification request, the data exchange is automated with third-party clearing houses which then further connect with payors to find out the patient's pharmacy benefit details. The coverage response received in an electronic verification request gets updated in the benefits summary section. You can edit the responses, if necessary. You can also initiate an electronic verification of an existing manual request.

To validate the insurance coverage and determine the coverage summary for each drug that’s prescribed to the patient under a care program, go to any care program enrollee record page and click **Pharmacy Benefits Verification**. The page contains a panel that lists the member plans associated with the patient. If the patient is associated with more than one member plan, you can connect with the patient to get details about the member plan that's considered for benefits verification. Depending on the type of verification you want to carry out for the patient, you can verify the coverage benefits against any member plan by clicking the New Electronic Request or New Manual Request buttons.

![Verify Manually or Electronically](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_pharmacy_benefits_verification_verify_manually_or_electronically.png)