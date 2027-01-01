---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb81d6a36b17f7bf41fa7811f4aa312d09f574b8ffa3d1c69d7a1ac3295ad1a1
title: Considerations for Complaint Intake with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_complaint_intake_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_complaint_intake_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29eb5ce0351f4b61be5a47dd0b9caffcddefa03490d26d1f7aaf9d8f0d366b97
description: Before you set up your agent, consider these key factors that affect its behavior and ensure a safe, effective experience for constituents.
products:
  - Public Sector
release: "264"
---
# Considerations for Complaint Intake with Agentforce

Before you set up your agent, consider these key factors that affect its behavior and ensure a safe, effective experience for constituents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

- **Complaint Categorization (Type and Subtype):** From a constituent’s description, the agent determines the type and subtype for the complaint by selecting from the allowed picklist values on the Public Complaint object. To ensure that complaints are categorized correctly:
    
    - Review and customize the picklist values for the Type and Subtype fields on the Public Complaint object to match the kinds of issues your agency handles.
    - Deactivate any predefined values that don’t apply. See Add or Edit Picklist Values.
    - After you customize the picklist values, update the instructions in the Complaint Intake subagent to guide the agent’s selections. See Edit a Standard Subagent in the Legacy Builder.
- **Handling Sensitive Complaints and Escalation:** By default, the Einstein Trust Layer scans prompt responses for toxic language. However, to effectively manage sensitive complaints, you must enhance the agent's default behavior. The agent includes a standard **Inappropriate\_Content** subagent designed to stop the process if it detects sensitive or inappropriate user input (such as violence, harassment, illegal activities, and so on). This default behavior is not sufficient for a human handoff. To ensure that constituents receive proper assistance, you must override the **Inappropriate\_Content** subagent with new behavior that calls the **Escalation** subagent to transfer the conversation to a human agent. See Create the Complaint Intake Agent for instructions.
- **Email Acknowledgment Limits:** The Email Complaint Acknowledgment flow uses the Send Email flow action. Be aware that each licensed org can send single emails to a maximum of 5,000 external email addresses per day (based on GMT). See Flow Core Action: Send Email.