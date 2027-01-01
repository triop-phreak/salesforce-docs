---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 114a8213f5bf740f0e5918862bc5c352446e3282aa4a36a4b38dfd30f8728201
title: Mastercom® Integration for Dispute Resolution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_chargeback_tdm.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 399e14e0d39aee72235c7dbc8f8c4f51066c5a28d892bfe2949ae74d4bbc4931
description: Streamline the resolution of disputed Mastercard transactions by integrating Transaction Dispute Management with Mastercom®. This integration supports the full chargeback lifecycle, covering initial disputes, chargeback, second presentment, and arbitration. Use prebuilt flows, Omniscripts, integration definitions, and Stage Management to create the end-to-end workflow.
products:
  - Financial Services
release: "264"
---
# Mastercom® Integration for Dispute Resolution

Streamline the resolution of disputed Mastercard transactions by integrating Transaction Dispute Management with Mastercom®. This integration supports the full chargeback lifecycle, covering initial disputes, chargeback, second presentment, and arbitration. Use prebuilt flows, Omniscripts, integration definitions, and Stage Management to create the end-to-end workflow.

A typical chargeback process for a credit card transaction can include these stages.

## Transaction Initiated

A cardholder makes a purchase by using a credit card. The transaction involves the cardholder, the merchant, the acquirer who is the merchant's bank, and the issuer who is the cardholder's bank.

## Dispute Intake

The cardholder identifies a problem in the transaction and contacts their issuer to dispute the transaction. At times, certain systems used by the issuer can also proactively detect issues with a transaction, especially if it’s a case of potential fraud.

## Raise Merchant Alerts

The issuer raises an alert for the disputed transaction and collaborates with a merchant alert provider, for example, Ethoca Merchant Alerts™, to resolve the dispute without a chargeback. If the merchant rejects the alert or doesn’t respond to the alert within a specified time, the issuer can initiate a chargeback.

## Initiate Chargeback

The issuer initiates the chargeback by reversing the transaction on a provisional basis. It debits the transaction amount from the acquirer and credits it to the cardholder’s account.

## Merchant Response

A merchant who receives a chargeback can either accept it or provide evidence to dispute it. When the merchant agrees with the dispute, the chargeback process ends. However, when the merchant believes that the chargeback is invalid, they can challenge it by providing evidence to prove the credibility of the original transaction.

## Second Presentment

When the merchant disputes the chargeback, they present the transaction again to the issuer with additional information.

## Issuer Review of Second Presentment

The issuer reviews the evidence provided by the merchant and decides to either accept or reject the second presentment. When the issuer considers the evidence insufficient, they reject the second presentment with supporting evidence, which initiates the arbitration process between the issuer and the merchant. When the issuer finds the evidence satisfactory, they reverse the chargeback and return the funds to the merchant's account.

## Pre-Arbitration

If the issuer rejects the second presentment, the dispute enters the pre-arbitration phase. During this phase, the issuer and the merchant negotiate and present additional evidence to resolve the dispute without escalating it to arbitration. The pre-arbitration phase aims to reach a mutual agreement and avoid a binding decision by an external party. When the parties resolve the dispute during pre-arbitration, the chargeback process concludes. Otherwise, the dispute proceeds to arbitration.

## Arbitration

When pre-arbitration doesn’t settle the dispute, the process moves to arbitration. In the arbitration phase, a third party, often a card network, reviews all the evidence and arguments presented by both the issuer and the merchant. The arbitrator makes a binding decision based on the merits of the case. This decision determines the outcome of the dispute, ensuring a fair resolution for both parties involved.

- **[Prebuilt Flows for Initiating Chargeback and Reviewing Second Presentment for Mastercard Transaction Disputes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_flows_initiating_chargeback_and_reviewing_second_presentment.htm&release=264.0.0&type=5)**  
    To streamline and automate the process of initiating chargebacks and reviewing the second presentment, use prebuilt record-triggered flows and screen flows.
- **[Enable Merchant Alerts for Mastercard Transaction Disputes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_merchant_alerts_for_disputed_transactions.htm&release=264.0.0&type=5)**  
    Transaction Dispute Management integrates with Ethoca Merchant Alerts™ to notify merchants about disputed transactions through alerts. With this integration, you can communicate with the merchants involved in disputed transactions and reduce the likelihood of chargebacks. The alert statuses and outcomes are stored in Salesforce. Your dispute processing team can use the alert status and outcome to monitor the dispute resolution workflow and facilitate faster dispute resolutions.
- **[Configure the Endpoint for Mastercom®](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_configure_endpoint.htm&release=264.0.0&type=5)**  
    Create external credentials and named credentials with details of how Salesforce is authenticated with Mastercom.
- **[Set Up Integrations with Mastercom® for Chargebacks](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_set_up_integrations_with_mastercom.htm&release=264.0.0&type=5)**  
    Use integration definitions to specify the details of how Salesforce integrates with Mastercom to initiate chargebacks for transaction disputes. Create integration definitions to call the Mastercom APIs.
- **[Set Up Integrations with Mastercom® for Second Presentment](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_set_up_integrations_mastercom_second_presentment.htm&release=264.0.0&type=5)**  
    Transaction Dispute Management uses integration definitions to specify the details of how Salesforce integrates with Mastercom to address the second presentment received in response to a chargeback. Create integration definitions to call the Mastercom APIs.
- **[Set Up Integrations with Mastercom® for Pre-Arbitration and Arbitration](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_set_up_integrations_with_mastercom_for_pre_arbitration_and_arbitration.htm&release=264.0.0&type=5)**  
    Transaction Dispute Management uses integration definitions to specify the details of how Salesforce integrates with Mastercom to initiate pre-arbitration and arbitration processes in response to a second presentment. Create integration definitions to call the Mastercom APIs.
- **[Configure Pre-Arbitration Rules for Mastercard Transaction Disputes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_set_up_a_decision_matrix_to_identify_reason_codes_for_pre_arbitration.htm&release=264.0.0&type=5)**  
    When a disputed Mastercard transaction isn’t resolved during the second presentment, you can initiate pre-arbitration or arbitration based on the reason code that’s associated with the transaction. Mastercom mandates that disputed transactions with specific reason codes must undergo pre-arbitration before they can proceed to arbitration. For example, pre-arbitration is required where the dispute is associated with reason codes, such as 4808, 4837, and 4853.
- **[Update Omniscript to Collect Chargeback Details for Mastercard Transaction Disputes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_update_omniscript_collect_chargeback_details.htm&release=264.0.0&type=5)**  
    Give your dispute case owners a guided process to review the details of a Mastercard disputed transaction and decide whether to proceed with a chargeback. Update the Omniscript and use it in the Stage Management Plan for initiating a chargeback.
- **[Collect Pre-Arbitration and Arbitration Details for Mastercard Transaction Disputes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_collect_pre_arbitration_and_arbitration_details.htm&release=264.0.0&type=5)**  
    Give your dispute case owners a guided process to collect the details required for initiating pre-arbitration or arbitration for a disputed Mastercard transaction that wasn’t resolved during the second presentment. With the guided process, dispute case owners can update the reason code and reason subcode if the ones assigned during the chargeback are no longer appropriate.
- **[Review Pre-Arbitration and Arbitration Details for Mastercard Transaction Disputes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_review_pre_arbitration_and_arbitration_details.htm&release=264.0.0&type=5)**  
    Give your dispute case owners a guided process to review the details collected for initiating pre-arbitration. With the guided process, dispute case owners can either accept pre-arbitration and close the dispute or escalate the case to arbitration.