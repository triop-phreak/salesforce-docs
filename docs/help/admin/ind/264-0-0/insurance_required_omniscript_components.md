---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a29927add229e963478f1c1be42e1e50faf53e1666e014ce0e6137eae95835b
title: Required Omniscript Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_required_omniscript_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_required_omniscript_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d759606fa091c83aaab77115c7322083c97a08ea10c0a201803ece7799b5b443
description: Verify that the required components are in place in Salesforce to support the Request Insurance Proof service process. The Address Update Omniscript calls these Integration Procedures, Omnistudio Data Mappers, FlexCards, and Apex classes.
products:
  - Insurance
release: "264"
---
# Required Omniscript Components

Verify that the required components are in place in Salesforce to support the Request Insurance Proof service process. The Address Update Omniscript calls these Integration Procedures, Omnistudio Data Mappers, FlexCards, and Apex classes.

Integration Procedure Actions:

- FSCInsRqstInsPrf\_FetchAssetsorParticipants
- FSCInsRqstInsPrf\_FetchPolicies
- FSCInsRqstInsPrf\_GetSelectedPolicyDetails
- FSCInsSelfService\_SetServiceProcessAccountContext\_Procedure
- FSCInsServiceProcess\_GetAccountDetails\_Procedure

FlexCards:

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

Data Transforms:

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