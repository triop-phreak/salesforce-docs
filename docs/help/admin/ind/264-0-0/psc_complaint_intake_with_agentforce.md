---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55409ed17f69bff45e82e6582a7f783deaa27934f88a6dcb1fcee7c40296a6ba
title: Complaint Intake with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_complaint_intake_with_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_complaint_intake_with_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0bc12371b2f633203546c1833de2d83acf6bb0fc02aa237a64b1008772a490d
description: Provide an Agentforce Service agent on your self-service site to help constituents file complaints easily. Have the agent answer questions about the intake process and guide the constituent to provide all the details needed to triage the complaint and begin a review.
products:
  - Public Sector
release: "264"
---
# Complaint Intake with Agentforce

Provide an Agentforce Service agent on your self-service site to help constituents file complaints easily. Have the agent answer questions about the intake process and guide the constituent to provide all the details needed to triage the complaint and begin a review.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

When constituents file complaints on your self-service site, they often face challenges from a lack of clarity on procedures and the complex-nature of the forms to fill out to report an issue effectively. Complaints that are incomplete or filed with the wrong agency can prevent timely interventions for constituents.

To improve the quality and efficiency of your complaint filing process, build an agent with the prebuilt Complaint Intake subagent and integrate with your self-service site to provide conversational assistance to constituents who want to report issues, incidents, and concerns to your agency.

The agent can assist constituents in these ways:

- Answer their questions about the intake and remedy process, the information to provide, or the next steps.
- Confirm whether your agency can handle the complaint and provide contact information for the appropriate agency if it can't.
- Extract key complaint details from the conversation and prompt them for any missing information required to help effectively address the complaint
- Check and alert them to a complaint they previously filed about the matter that is pending resolution, and avoid a duplicate submission
- Show them a preview of the complaint information to review and confirm
- File the complaint and send an email acknowledgment with a summary for review and confirmation.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_important.png)

Important This agent is designed for routine public complaints. It should not be used for emergencies or to report sensitive matters involving violence, abuse, self-harm, harassment, or illegal activity. Such matters should be reported through appropriate channels to be handled by trained professionals.

- **[Complaint Intake Subagents and Actions](https://help.salesforce.com/s/articleView?id=ind.psc_complaint_intake_topic_and_actions.htm&release=264.0.0&type=5)**  
    To help you build an agent to simplify complaint filing for constituents, Public Sector includes a Complaint Intake subagent, related actions, and underlying flows and prompt templates.
- **[Considerations for Complaint Intake with Agentforce](https://help.salesforce.com/s/articleView?id=ind.psc_complaint_intake_considerations.htm&release=264.0.0&type=5)**  
    Before you set up your agent, consider these key factors that affect its behavior and ensure a safe, effective experience for constituents.
- **[Configure Prerequisites for Complaint Intake with Agentforce](https://help.salesforce.com/s/articleView?id=ind.psc_configure_prerequisites_for_complaint_intake.htm&release=264.0.0&type=5)**  
    Before you set up the agent to assist constituents to file complaints, complete these prerequisites.
- **[Set Up the Complaint Intake Agent](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_complaint_intake_agent.htm&release=264.0.0&type=5)**  
    Create an agent with the Agentforce Service Agent template and ensure that the necessary subagents are enabled. Then, assign permissions to the agent user. To enable the agent’s authority-checking capability, upload your policy manuals to a new data library and connect it to the Complaint Intake subagent. These documents inform the agent's Check Complaint Authority action. Finally, test and activate your agent.
- **[Set Up the Complaint Intake Employee Agent](https://help.salesforce.com/s/articleView?id=ind.aps_setup_complaint_intake_employee_agent.htm&release=264.0.0&type=5)**  
    Configure an Agentforce agent to help complaint intake employees create, classify, and route complaints while ensuring compliance with mandatory reporting requirements.