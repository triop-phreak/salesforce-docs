---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d835efe65a338bed8d10836f923544d599f0bc25b2ad900e9ae8b9ea7078eb80
title: Case Referral Intake Guided Flows Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_case_referral_intake_flows_setup_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_case_referral_intake_flows_setup_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7a3d1517999549dc22aa4654d72f5e68de986009be2b7462dcd5fcb58de36e4
description: Review the Omnistudio components that the Case Referral Intake guided flows use.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Case Referral Intake Guided Flows Components

Review the Omnistudio components that the Case Referral Intake guided flows use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_case_referral_intake_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Case Referral Intake. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

 
| Component | Type |
| --- | --- |
| SPCM/CreateReferralCase | Omniscript |
| SPCM/EditReferral | Omniscript |
| SPCM/SubmitReferral | Omniscript |
| SPCM/AttachFilesToReferral | Integration Procedure |
| SPCM/SearchClientByName | Integration Procedure |
| SPCM/SearchReferrerByName | Integration Procedure |
| PSSDRAssociateCaseWithReferral | Omnistudio Data Mapper |
| PSSDRAttachFile | Omnistudio Data Mapper |
| PSSDRCreateCaseParticipantsForReferral | Omnistudio Data Mapper |
| PSSDRExtractSavedApplicationURL | Omnistudio Data Mapper |
| PSSDRFetchAssessment | Omnistudio Data Mapper |
| PSSDRFetchInteractionSummaryRecord | Omnistudio Data Mapper |
| PSSDRFetchReferralValues | Omnistudio Data Mapper |
| PSSDRGetAccountRecordsForTypeAhead | Omnistudio Data Mapper |
| PSSDRGetCaseId | Omnistudio Data Mapper |
| PSSDRGetReferralDetails | Omnistudio Data Mapper |
| PSSDRSaveOrUpdateReferral | Omnistudio Data Mapper |
| PSSDRSaveReferralCase | Omnistudio Data Mapper |
| PSSDRSearchAccountByName | Omnistudio Data Mapper |
| PSSDRSearchContactByName | Omnistudio Data Mapper |
| PSSDRTransformClientRecord | Omnistudio Data Mapper |
| PSSDRTransformReferrerRecord | Omnistudio Data Mapper |
| PSSDRUpdateAndInsertInteractionSummary | Omnistudio Data Mapper |
| PSSReferralCreateAccountAndContact | Flexcard |