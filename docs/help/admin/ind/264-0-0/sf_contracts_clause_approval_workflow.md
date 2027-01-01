---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 551b90b5f166b67295515b0f7b9407a6c04798b077d225fd30bcc741e885165b
title: Clause Approval Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_clause_approval_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_clause_approval_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1dc1cc62ce9b446b269792dfdde659ba2b11335df60e99c3b99ed287f79b6b47
description: Set up a clause approval workflow to send your draft clause for approval to your internal stakeholders, such as managers, and the legal team. The Submit for Approval action triggers the approval workflow. Salesforce verifies the list of approvers and automatically initiates the approval request notification via email, based on configuration.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Clause Approval Workflow

Set up a clause approval workflow to send your draft clause for approval to your internal stakeholders, such as managers, and the legal team. The Submit for Approval action triggers the approval workflow. Salesforce verifies the list of approvers and automatically initiates the approval request notification via email, based on configuration.

To successfully trigger and complete the approval workflow for a clause, consider this sample configuration.

- Approval Steps: Specifies the individual approvers who receive the request for clause approval.
- Final Approval Actions: Defines the subsequent action after the clause is approved.
    
    In the sample [Set Up Approval Process Detail Page For Clause](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_approval_process_for_clause.htm&release=264.0.0&type=5 "Define at least one approval step and configure the field update settings for approval, rejection, and recall actions to activate the clause approval process."), the clause is set to move to the Active status.
- Final Rejection Actions: Defines the subsequent action after the clause is rejected.
    
    In the sample [Set Up Approval Process Detail Page For Clause](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_approval_process_for_clause.htm&release=264.0.0&type=5 "Define at least one approval step and configure the field update settings for approval, rejection, and recall actions to activate the clause approval process."), the clause is set to move to the Draft status.
- Recall Actions: Defines the subsequent action after you recall a clause that was sent for internal approval. You can recall the approval request if you want to modify the draft clause.
    
    In the sample [Set Up Approval Process Detail Page For Clause](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_approval_process_for_clause.htm&release=264.0.0&type=5 "Define at least one approval step and configure the field update settings for approval, rejection, and recall actions to activate the clause approval process."), the clause is set to move back to the Draft status.

## Prerequisite for creating a clause approval workflow

- Enable the Clause Management User permission set license in the company.
- Assign Clause Designer User permission sets to your admin users.
- Share clause records to the internal and digital experience users based on Share Settings. See [Share Settings](https://help.salesforce.com/s/articleView?id=platform.managing_the_sharing_model.htm&type=5&language=en_US).
- Configure email templates for clause approval actions. See:
    
    - [Create Text Email Templates in Salesforce Classic](https://help.salesforce.com/s/articleView?id=sales.creating_text_email_templates.htm&type=5&language=en_US)
    - [Creating the Email Template](https://help.salesforce.com/s/articleView?id=xcloud.os_emailing_an_omniscript_24051.htm&type=5&language=en_US)

1. **[Extract the Clause Category ID for Clause Approval](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_extract_the_clause_category_id.htm&release=264.0.0&type=5)**  
    Use the clause category ID to define the clause approval process for a clause category.
2. **[Define a Clause Approval Process Name](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_define_a_clause_approval_process_name.htm&release=264.0.0&type=5)**  
    Create a clause approval process and define the final approval, final rejection, and recall actions. The clause approval process setup ensures that the clause status reflects the defined action when a clause is approved, rejected, or recalled.
3. **[Set Up Approval Process Detail Page For Clause](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_approval_process_for_clause.htm&release=264.0.0&type=5)**  
    Define at least one approval step and configure the field update settings for approval, rejection, and recall actions to activate the clause approval process.