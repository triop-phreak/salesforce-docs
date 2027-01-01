---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8530a1a2d9d9c19e6fcf0e7d5cdeb2200672f10a871ccfc56d96153f3a8b8d7
title: Salesforce Contracts End To End Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_end_to_end_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_end_to_end_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c037b86ad64bc575d8fb1ef4669b08f17bba6bb7285dd4f2a1e189aab991fe2
description: Salesforce Contracts automates and streamlines every stage of the contracting process.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Salesforce Contracts End To End Flow

Salesforce Contracts automates and streamlines every stage of the contracting process.

B2B contracts move through several stages during their lifecycle. In the authoring stage, documents are drafted. During negotiation, all parties agree on the contract’s language, duration, terms, and conditions, and internal stakeholders approve the contract. The contract then enters the execution stage, where each party electronically signs the agreement. After all parties sign, the contract is activated and obligations are tracked through the compliance stage.

![The end-to-end lifecycle of a contract in Salesforce Contracts, starting from authoring to activating a contract.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_contract_end_to_end_244.png)

This walkthrough shows how a sales executive creates a contract from a quote, negotiates the terms, and signs the contract document.

1. Authoring: Generate contract documents by using Document Template Designer to create contract document templates, or use dynamic document generation to apply pre-configured templates.
    
    1. Initiate the creation of a contract document from an order, opportunity, or quote, or from a standard or custom object. See [Create a Contract from an Opportunity, Order, or Quote](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_contract_from_an_opportunity_order_or_quote.htm&release=264.0.0&type=5 "Using the Create Contract action button, you can create a contract directly from any object. The data from the object is copied to the contract object based on the defined field mappings. The field mappings can include both parent-to-parent mappings and child-to-child mappings.") or [Create a Contract from a Standard or Custom Object](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_contract_from_a_standard_or_custom_object.htm&release=264.0.0&type=5 "You can directly generate contracts from a standard or custom object using the Create Contract action button."). For example, select **Create Contract** from the quote object to create a contract.
        
        The contract page displays the contract header with the account name, current contract status, start and end dates, and contract term.
        
        The Contract Status values represent the states that the contract moves through during its lifecycle. The contract document section shows the current document version and status.
        
        The three tabs — Related, Details, and Obligations — show related records, contract fields, and obligation tracking.
        
        ![Contract overview page showing the header, status path, contract document section, and Related, Details, and Obligations tabs.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_end_to_end_flow1_1_1.png)
    2. Create a new document by selecting a document template, importing an existing document, or creating a document in Microsoft 365. See [Generate Contract Document Versions](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_generate_a_contract_document.htm&release=264.0.0&type=5 "When you create a new contract or modify an existing contract, you can create a new document by selecting a document template or by importing a pre existing document or by creating a document in Microsoft 365."). To generate a contract document, select a pre-configured template from the list under **Generate Contract**. View the generated PDF and DOCX document to verify the content.
    3. Create Version 1 of the contract document by selecting **Check In**.
        
        ![Contract document view showing Version 1 with the Check In button, version details, and imported contract file.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_end_to_end_flow_2_1.png)
2. Negotiation: Share the contract document offline with the counterparties. The customer makes adjustments to the document and returns it for review. See [Create New Contract Document Versions](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_new_contract_document_versions_.htm&release=264.0.0&type=5 "When a contract document has already been generated, you can generate a new contract document, using the same template or a different template.").
    
    1. Download and share the DOCX version of the contract document with the counterparties. Accept or reject the updates and save the DOCX file. See [Contract Review in Microsoft 365](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_review.htm&release=264.0.0&type=5 "Salesforce facilitates a seamless internal collaboration and external review process for contract management.").
    2. Upload the updated DOCX file by using **Import Contract**. Importing generates a new contract document version for internal approval.
    3. Select **Check In** to create Version 2 of the contract document.
3. Approval: Configure approvers and approval criteria by using the Salesforce approval workflow. The contract moves through the approval process based on the workflow configuration.
    
    1. Select **Submit for Approval** to send the contract document for internal approval. After the contract is approved, the status updates to reflect the next stage in the configured state model.
4. Execution: Salesforce Contracts includes built-in integration with DocuSign. Send documents to recipients for e-signature. After all recipients sign the document, the signed version syncs back to the contract record. See [Submit a Contract for E-Signature](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_submit_a_contract_for_esignature.htm&release=264.0.0&type=5 "DocuSign manages the contract document signature flow. Use the Send for Signature button to initiate the e-signature process.").
    
    1. Select **Send for Signature** to send the contract document for e-signature.
    2. The Document E-Signature page opens, where you add recipient details, the email subject and message, and the documents to attach.
    3. After you complete all fields, select **Send**. DocuSign sends a notification email to the recipient, who then accesses, reviews, and signs the document. The contract status updates to Awaiting Signature.
    4. To verify that the e-signature envelope was signed, update the envelope status by selecting **Update Envelope Status**.
        
        The contract status updates to Signed and Salesforce generates a PDF version of the signed document with the prefix "signed".
        
        ![Contract record at the Signed status with the contract document section and Related, Details, and Obligations tabs.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_end_to_end_flow_8_1.png)
5. Activation: From the contract actions menu, select **Activate**. The contract status updates to Activated.
    
    ![Contract record at the Activated status.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_end_to_end_flow_9_1.png)
6. Compliance: After a contract is activated, track contractual commitments by creating obligations. Assign each obligation to an owner and monitor its compliance status — Compliant, Non-Compliant, or At Risk. Automated alerts notify owners when deadlines approach. See [Obligation Management](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_obligation_management.htm&release=264.0.0&type=5 "Associate obligations with contracts to track contractual commitments. Assign each obligation to an owner, monitor compliance status, and receive automated notifications when deadlines approach.").
    
    Use Salesforce Contracts Analytics dashboards to monitor contract status, track renewal timelines, and identify compliance risks across your contract portfolio. See [Salesforce Contracts Analytics](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_salesforce_contracts_analytics.htm&release=264.0.0&type=5 "Salesforce Contracts Analytics is a CRM Analytics powered solution that provides data-driven dashboards to analyze the data from various contract stages from creation to negotiation and approval.").