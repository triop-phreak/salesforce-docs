---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54f6ae7877c7d89a27d0bae0bf4bb27c7d87658bd82b40fd0f80bb66bf5e21c2
title: Integration Definitions for Visa Transaction Disputes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_tdb_integ_def_visa_trxn_disputes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdb_integ_def_visa_trxn_disputes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 464c9fbc3947ceae0694d80562c697a90a01e909ada67149ff254aa8ce9661fa
description: Review the provider operation names required to create integration definitions for each stage of the Visa dispute lifecycle.
products:
  - Financial Services
release: "264"
---
# Integration Definitions for Visa Transaction Disputes

Review the provider operation names required to create integration definitions for each stage of the Visa dispute lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Integrations for Transaction Inquiry

 
| Provider Operation Name | Description |
| --- | --- |
| FSC\_VisaTransactionInquiry | Performs a search in Visa Resolve Online (VROL) to identify transactions that match specific criteria, such as card number or date. |
| FSC\_VisaGetTransDetails | Retrieves the complete transaction details, including merchant data and authorization codes, for a specific transaction ID. |
| FSC\_GetThirdPartyVisaEnrichment | Retrieves the additional merchant enrichment from Visa to populate the transaction with recognizable merchant details. |

## Integrations for Dispute Submission

 
| Provider Operation Name | Description |
| --- | --- |
| FSC\_VisaCreateCase | Opens a new parent case in VROL. |
| FSC\_VisaFraudReport | Submits a fraud report linked to a transaction to VROL. |
| FSC\_VisaGetFraudDetails | Retrieves the details of a previously submitted fraud report. |
| FSC\_VisaInitiateDispute | Creates the dispute record within the parent VROL case. |
| FSC\_VisaSubmitDisputeReqDetails | Sends the completed dispute questionnaire, evidence, and amounts to VROL. |
| FSC\_VisaGetDisputeReqDetails | Retrieves the current details of a submitted dispute from VROL. |
| FSC\_SubmitVisaDisputeAuthType | Submits the specific data required for authorization-related disputes. |
| FSC\_SubmitVisaDisputeFraudType | Submits the specific data required for fraud-related disputes. |
| FSC\_SubmitVisaDisputeProcError | Submits the specific data required for processing-error-related disputes. |
| FSC\_SubmitVisaDisputeConsumerType | Submits the specific data required for consumer disputes. |
| FSC\_RecallVisaDispute | Submits a recall request to VROL to withdraw a submitted dispute. |
| FSC\_DeleteVisaDispute | Requests the deletion of a dispute case in VROL. |
| FSC\_HyperSearch | Performs a broad search within VROL to locate specific dispute cases. |
| FSC\_VisaGetAssociateTransList | Retrieves a list of transactions that can be associated with the current dispute. |
| FSC\_VisaGetAssociateTransSelection | Retrieves details for a specific transaction selected for the association. |
| FSC\_VisaSubmitAssociateTrans | Submits a request to link a selected transaction to the current dispute. |

## Integrations for Dispute Response

 
| Provider Operation Name | Description |
| --- | --- |
| FSCVisa\_GetDisputeResponse | Retrieves the merchant’s full response, including any supporting evidence and documents. |
| FSCVisa\_AcceptDisputeResponse | Submits an acceptance of the merchant’s response to VROL, which closes the dispute in the merchant's favor. |

## Integrations for Pre-Arbitration

 
| Provider Operation Name | Description |
| --- | --- |
| FSC\_VisaInitPreArbRequest | Starts a new pre-arbitration filing in VROL. |
| FSC\_VisaInitPreArbResponse | Starts a response record for an incoming pre-arbitration challenge. |
| FSC\_VisaRecallPreArbRequest | Submits a request to withdraw a pre-arbitration filing. |
| FSC\_VisaRecallPreArbResponse | Submits a request to withdraw a pre-arbitration response. |
| FSC\_VisaAcceptPreArbRequest | Submits an acceptance of the opposing party's pre-arbitration filing. |
| FSC\_VisaAcceptPreArbResponse | Submits an acceptance of the opposing party's pre-arbitration response. |
| FSC\_GetVisaPreArbDetails | Retrieves the status and full details of a specific pre-arbitration case. |
| FSC\_VisaGetPreArbRespDetails | Retrieves the details of a response to a pre-arbitration case. |
| FSC\_VisaGetIssPreArbRespDetails | Retrieves the details specifically for an issuer's pre-arbitration response. |
| FSCVisa\_GetPreArbId | Retrieves the unique VROL identifier for a pre-arbitration case. |
| FSC\_VisaGetPreArbRespId | Retrieves the unique VROL identifier for a pre-arbitration response. |
| FSC\_VisaStorePreArbDetails | Saves the pre-arbitration details in Salesforce without submitting to VROL. |

## Integrations for Arbitration

 
| Provider Operation Name | Description |
| --- | --- |
| FSC\_VisaSubmitDisputeFiling | Submits the arbitration filing to VROL for a ruling. |
| FSC\_VisaWithdrawArbitration | Submits a withdrawal request to VROL, indicating acceptance of liability and ending the arbitration process. |
| FSC\_VisaGetDisputeFilingDetails | Retrieve the details, documents, and status related of an existing arbitration filing. |
| FSC\_VisaStoreFilingDetails | Saves the arbitration filing details in Salesforce without submitting to VROL. |
| FSC\_VisaGetArbId | Retrieves the unique VROL identifier for an arbitration filing. |

## Integrations for Appeal

 
| Provider Operation Name | Description |
| --- | --- |
| FSC\_VisaSubmitAppealFiling | Submits an appeal against a final arbitration ruling to VROL. |

## Integrations for Status Polling

 
| Provider Operation Name | Description |
| --- | --- |
| FSC\_VisaPollQueues | Runs the scheduled batch job to poll VROL queues for updates on all open dispute cases. |