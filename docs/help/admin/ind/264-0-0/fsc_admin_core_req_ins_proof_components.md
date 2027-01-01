---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fc6b93d3d20bb1e78192c54398aa0cb1cfd541cd31d58b119d99c996d74f1ff
title: Required Omniscript Components for the Request Insurance Proof Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_req_ins_proof_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_req_ins_proof_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f31810965d950577b8e2a1145a2f7fada187999cad639a310be29e7fe81c51db
description: Verify that the required components are in place in Salesforce to support the Request Insurance Proof service process. The Proof of Insurance Omniscript calls these Integration Procedures, Omnistudio Data Mappers, Flexcards, and Apex classes.
products:
  - Financial Services
release: "264"
---
# Required Omniscript Components for the Request Insurance Proof Service Process

Verify that the required components are in place in Salesforce to support the Request Insurance Proof service process. The Proof of Insurance Omniscript calls these Integration Procedures, Omnistudio Data Mappers, Flexcards, and Apex classes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Integration Procedure Actions:

- FSCInsRqstInsPrf\_FetchAssetsorParticipants
- FSCInsRqstInsPrf\_FetchPolicies
- FSCInsRqstInsPrf\_GetSelectedPolicyDetails
- FSCInsSelfService\_SetServiceProcessAccountContext\_Procedure
- FSCInsServiceProcess\_GetAccountDetails\_Procedure

Flexcards:

- FSCInsRqstInsPrfAssetsSummary
- FSCInsRqstInsPrfCallScript
- FSCInsRqstInsPrfDisplayAssetsHeader
- FSCInsRqstInsPrfDisplayAssetsInfo
- FSCInsRqstInsPrfDisplayParticipantsHeader
- FSCInsRqstInsPrfDisplayParticipantsInfo
- FSCInsRqstInsPrfDisplayPolicyDetails
- FSCInsRqstInsPrfParticipantsSummary
- FSCInsServiceProcessDisplayNewCaseConfirmationIcon
- FSCInsServiceProcessDisplayNewCaseConfirmationIcon
- FSCInsServiceProcessShowAccountDetails

Data Mappers:

- FSCInsGetAccountId
- FSCInsRqstInsPrfGetAllPolicies
- FSCInsRqstInsPrfGetPolicies
- FSCInsRqstInsPrfGetPolicyAssets
- FSCInsRqstInsPrfGetPolicyCoverages
- FSCInsRqstInsPrfGetPolicyParticipants
- FSCInsRqstInsPrfPdfMapper
- FSCInsRqstInsPrfTransformPolicies
- FSCInsRqstInsPrfTransformPolicyAssets
- FSCInsRqstInsPrfTransformPolicyDates
- FSCInsRqstInsPrfTransformPolicyDetails
- FSCInsRqstInsPrfTransformPolicyParticipants
- FSCInsServiceProcessExtractAccountDetails

Apex Classes:

- FSCInsRqstinsPrfHelperFunction: Creates Case and Service Request by using Salesforce ConnectApi
- FSCInsUtilityClass: Utility class used in apex class