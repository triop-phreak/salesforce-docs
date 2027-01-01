---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe5b6ac8748467424c2598345816c18ea7b7f94f7c8d530bbce178dfeeccc2bf
title: Dispute Intake Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_tdm_intake_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_intake_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df84d7b4c3dcc126afc7f4bc6649f526b095d93c2d26ac2f630dee6745ca57e1
description: To guide service representatives through a structured assessment, configure the components of the dispute intake process. Define assessment questions by using the Discovery Framework sample templates. Customize the dispute intake Omniscript to capture the details needed to validate disputes accurately.
products:
  - Financial Services
release: "264"
---
# Dispute Intake Process

To guide service representatives through a structured assessment, configure the components of the dispute intake process. Define assessment questions by using the Discovery Framework sample templates. Customize the dispute intake Omniscript to capture the details needed to validate disputes accurately.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- **[Deploy Discovery Framework Sample Templates for Transaction Dispute Management](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_add_transaction_dispute_questions.htm&release=264.0.0&type=5)**  
    Help your service representatives collect the right information for Mastercard, Visa, and Automated Clearing House (ACH) transaction disputes. Deploy pre-built sample templates to add guided questionnaires to your Salesforce instance. These templates include sample questions, Omniscripts, and integration procedures that make it easier and faster to gather customer dispute details.
- **[Associate the Dispute Intake OmniScript to an Action Launcher Deployment](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_associate_the_dispute_intake_os_to_an_action_launcher_deployment.htm&release=264.0.0&type=5)**  
    The FSC/TransactionDisputeManagement OmniScript guides users in capturing a customer dispute request. Service representatives can launch this Omniscript from the record details page of a person account to capture a dispute request.
- **[Set Up Deflection for Disputed Transactions](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_set_up_deflection_for_disputed_transactions.htm&release=264.0.0&type=5)**  
    Transaction deflection helps you redirect the disputed transactions based on predefined business rules and criteria. The deflection feature in Transaction Dispute Management gives you the flexibility of defining certain thresholds for transactions using an expression set. During a dispute request intake, when transactions don’t satisfy the thresholds, they can be resolved without requiring further investigations.
- **[Configure Dispute Intake without Transaction Enrichment](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_dispute_intake_without_enrichment.htm&release=264.0.0&type=5)**  
    Transaction Enrichment is an optional feature in Transaction Dispute Management. If you don’t want to enrich the financial transactions with merchant information, deactivate the enrichment-related components in the dispute intake OmniScript.