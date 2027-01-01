---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c29b517c2174865e361d410a1026c83b19f0c0341b3eff673a470f78fb1d0f78
title: Configure the Request Insurance Proof Omniscript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_req_ins_proof_omniscript_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_req_ins_proof_omniscript_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c91c7bdb643c8012090abd7b12cc07906a5bcf2aca77764ec53352372641e55d
description: Customize the default configuration for Proof of Insurance Omniscript according to your business requirement.
products:
  - Financial Services
release: "264"
---
# Configure the Request Insurance Proof Omniscript

Customize the default configuration for Proof of Insurance Omniscript according to your business requirement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Create an Omniscript that walks users through requesting proof of insurance. To edit the Process Insurance Proof Request flow, open the Omnistudio app, go to the Omniscripts page, expand the FSCIns/RequestInsuranceProof Omniscript, and open the latest version.

The table lists the typical steps in a Proof of Insurance Omniscript.

   
| Component Name | Component Type | What it does | What it calls |
| --- | --- | --- | --- |
| SetServiceProcessAccountContext | Integration Procedure Action | Sets context ID and community base URL. Determines if the user is a community service user or a sales rep. | FSCInsSelfService\_SetServiceProcessAccountContext |
| FSCIns\_ServiceProcessGetAccountDetails | Integration Procedure Action | Retrieves the details related to the AccountId/ContextId. | FSCInsRqstinsPrf\_FetchPolicies |
| FetchPolicies | Integration Procedure Action | Retrieves the active insurance policy details related to the Account ld. | FSCInsRqstinsPrf\_FetchPolicies |
| SelectPolicy | Step | Shows insurance policies of the policyholder and prompts the user to select the policy that the user wants to request the proof of insurance for. | NA |
| SetNoPolicySelected | SetValues | If no policy is selected on the SelectPolicy step, then this value is set. | NA |
| SetNoPolicySelectedError | SetErrors | If no policy is selected on the SelectPolicy step, this error validation is set. When the user clicks the Next button, this error is shown to the user. | NA |
| FetchAssetsorParticipants | Integration Procedure Action | Fetches the asset and participant details related to the selected policy. | IntegrationProcedure: FSCinsRastinsPrf\_FetchAssetsorParticipants |
| ResetSelectedAssetsorParticipants | Set Values | Resets the selected assets of participants. | NA |
| SelectAssetorParticipant | Step | With this, customer rep or policyholder selects the asset or participant that the proof of insurance is needed for. | NA |
| SetSelectionIndicator | Set Values | Defines whether an asset or participant is selected on the SelectAssetorParticipant step. | NA |
| SetNoAssetSelectedError | Set Errors | Defines the error when no asset is selected on the SelectAssetorParticipant step. | NA |
| SetNoParticipantSelectedError | Set Errors | Defines the error when no participant is selected on the SelectAssetorParticipant step. | NA |
| SetSummaryScreenValues | Set Values | Sets the values required on the View Summary steps. | NA |
| Review Summary | Step | Shows the selected policy details, assets or participants, and presents a Submit button for the user to confirm the insurance proof request. Additionally, it shows a call script for the customer case rep persona to read out to the policy holder. | NA |
| GetSelectedPolicyDetails | Integration Procedure Action | Retrieves the policy coverage details related to the selected policy. | IntegrationProcedure: FSCInsRgstinsPrf\_GetSelectedPolicyDetails |
| CreateCase | Remote Action | Creates a case for the Request Insurance Proof process. | ApexClass: FSCinsRqstinsPrfHelperFunction AND Method: callCreateCaseApi |
| SetCreateCaseConfirmation | Set Values | Sets whether case creation is successful. | NA |
| SetCreateCaseConfirmationError | Set Errors | Sets the error message if case creation fails. | NA |
| CreateAttachment | PDF Action | Creates a PDF document for the selected Asset/Participant record. | Uses the FSCinsRqstinsPrfAttachmentTemplate document template and merges the merge field values and then generates a PDF document that gets attached to the new case. |
| SetCaseConfirmationDetails | Set Values | Set the case details (case number and URL). | NA |
| View Summary | Step | Shows the summary that the case is created. Also renders the case that's created as a link that leads to the case record page. | NA |