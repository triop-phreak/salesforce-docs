---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52a65d5ec03816c0400f8c3924df6083996538acb4cf5845e514ff69c740fb0f
title: Use Transaction Dispute Management Solution for End-To-End Transaction Dispute Resolution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_tdm_solution_usecase.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_solution_usecase.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 166ff79593a602f7c0282352f596f27526ed9bd19ea718cc0c30a0dbac307312
description: Discover how Transaction Dispute Management Solution features work in harmony to resolve financial disputes faster, eliminate swivel-chair operations, and maintain compliance from intake to closure.
products:
  - Financial Services
release: "264"
---
# Use Transaction Dispute Management Solution for End-To-End Transaction Dispute Resolution

Discover how Transaction Dispute Management Solution features work in harmony to resolve financial disputes faster, eliminate swivel-chair operations, and maintain compliance from intake to closure.

## Use Case: Rachel Morris's Unauthorized Concert Ticket Purchase

A service representative at Cumulus Bank receives a call from Rachel Morris, a cardholder who notices an unauthorized charge on her account for a concert ticket she never purchased. The bank investigates the dispute, engages the merchant, and potentially issues a provisional credit while processing a chargeback. Throughout this process, the bank keeps Rachel informed and complies with the Mastercard's dispute timeline rules.

- Capture the dispute through guided intake: The service representative opens the Dispute Intake Omniscript directly from Rachel's Account record page in Salesforce. The Omniscript guides the service representative through identifying the disputed financial account transaction, capturing Rachel's reason for the dispute, and recording the disputed amount. Discovery Framework questionnaire templates dynamically present more questions based on the dispute type and payment network, so you don't miss capturing detailed information.
- Enrich the transaction for clarity: Transaction Enrichment automatically adds merchant details, including name, logo, business category, and URL, to the disputed transaction. The enriched data helps Rachel confirm the transaction she's disputing and gives the service representative more context to support the investigation, without leaving Salesforce.
- Apply business rules to deflect or escalate: The Business Rules Engine evaluates Rachel's dispute against predefined expression sets and decision matrices. If the transaction amount or category meets deflection thresholds, the dispute is resolved immediately without further investigation. Because this transaction is a fraudulent case and the disputed amount is above the threshold, the system escalates it for full investigation and flags it for provisional credit issuance.
- Alert the merchant and monitor the outcome: By using the Ethoca Merchant Alerts integration, the system automatically notifies the concert ticket merchant of the dispute through the Ethoca Collaboration network. The FSCTransactionDisputeManagementShowAlertStatus Flexcard on the case record page shows the service representative the merchant alert status and outcome in real time, so they can monitor whether the merchant responds or resolves the dispute directly.
- Orchestrate the chargeback with Mastercard: When the merchant doesn’t resolve the dispute, the Stage Management plan advances the dispute item to the chargeback initiated stage. The Integration Execution Status component on the dispute item record shows the service representative the real-time status of the Mastercom integration callout. The system manages the second presentment, pre-arbitration, and arbitration stages in sequence, surfacing the right flows and guided decisions to the service representative at each stage.
- Close the dispute and capture institutional knowledge: After the chargeback is resolved in Rachel's favor, the Stage Management plan advances the dispute item to closure. All dispute records, including the case, dispute, dispute items, assessment records, and integration logs, are stored in Salesforce, giving any service representative at the bank a full audit trail of the dispute lifecycle without requiring a separate briefing.