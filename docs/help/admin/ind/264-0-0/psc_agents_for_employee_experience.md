---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4611070cd3fdc91a3bf04645feb8d80dbf988c5e26d05547a1701060d5e3797b
title: Agents for Employee Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_agents_for_employee_experience.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_agents_for_employee_experience.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0a05772a83693cc3b7c437f83d8decd9abb53451c359d4853b58d84df5d9ecf
description: Public Sector agents help complaint officers, hiring managers, and employees complete work directly from the Employee Experience portal.
products:
  - Public Sector
release: "264"
---
# Agents for Employee Experience

Public Sector agents help complaint officers, hiring managers, and employees complete work directly from the Employee Experience portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Three Public Sector agents are available to platform users on the Employee Experience portal: the Complaint Resolution Agent, the Skills-Based Candidate Sourcing Agent, and the LPI Assistance Agent.

## Complaint Resolution Agent

Complaint officers can use the Complaint Resolution Agent to:

- Get a consolidated summary of a complaint, with data from related records.
- Find similar resolved complaints to help determine resolution outcomes.
- Find similar unresolved complaints against the same perpetrator.
- Find similar complaints against the same perpetrator.
- Identify regulatory codes that the incident may have violated.
- Create violations for relevant regulatory codes.
- Initiate assessments to gather additional information about a complaint.
- Draft and send emails to complainants and perpetrators.
- Resolve complaints that have been open for more than 2 years.

## Skills-Based Candidate Sourcing Agent

Hiring managers can use the Skills-Based Candidate Sourcing Agent to:

- Extract required skills from a prompt or automatically from the job posting.
- Retrieve matching candidates and convert selected profiles into leads.
- Send personalized outreach emails and track lead status.

## LPI Assistance Agent

Employees can use the LPI Assistance Agent to find policy information and identify the licenses and permits that apply to their situation:

- Get answers to questions about agency policies, licensing requirements, and regulations.
- Answer clarifying questions to determine which licenses and permits apply.
- Get links to apply for the required licenses.

- **[Enable the Complaint Resolution Agent](https://help.salesforce.com/s/articleView?id=ind.psc_enable_complaint_resolution_agent_for_platform_users.htm&release=264.0.0&type=5)**  
    Set the required org preferences and assign permission sets to platform users so they can use the Complaint Resolution Agent on the Employee Experience portal.
- **[Clone the Employee Experience for Public Sector Permission Set](https://help.salesforce.com/s/articleView?id=ind.psc_clone_employee_experience_permission_set.htm&release=264.0.0&type=5)**  
    Clone the Employee Experience for Public Sector permission set, add object access for assessment and complaint records, and assign the cloned permission set to platform users.
- **[Set Up Data Cloud for Complaint Resolution](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_data_cloud_for_complaint_resolution.htm&release=264.0.0&type=5)**  
    Grant the Data Cloud Salesforce Connector access to complaint and regulatory code records, ingest the records into Data Cloud, and create a search index that the Complaint Resolution Agent can query.
- **[Set Up the Business Rule Engine for Complaint Resolution](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_business_rule_engine_for_complaint_resolution.htm&release=264.0.0&type=5)**  
    Create the decision matrices and expression set that the Complaint Resolution Agent uses to score complaints and recommend a resolution priority.
- **[Set Up Similar Complaints Agent Actions](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_similar_complaints_agent_actions.htm&release=264.0.0&type=5)**  
    Add the agent actions and prompt templates that let the Complaint Resolution Agent find similar complaints, similar unresolved complaints, and similar complaints against the same perpetrator.
- **[Create the Regulatory Code Retriever](https://help.salesforce.com/s/articleView?id=ind.psc_create_regulatory_code_retrievers.htm&release=264.0.0&type=5)**  
    Create a retriever in AI Models, formerly Einstein Studio, that returns active regulatory codes so the Complaint Resolution Agent can identify potentially violated codes.
- **[Skills-Based Candidate Sourcing Agent on the Employee Experience Portal](https://help.salesforce.com/s/articleView?id=ind.psc_skills_based_candidate_sourcing_agent_for_employees.htm&release=264.0.0&type=5)**  
    Hiring managers can use the Skills-Based Candidate Sourcing Agent on the Employee Experience portal to identify candidates by skill, convert profiles into leads, and send personalized outreach emails.
- **[LPI Assistance Agent on the Employee Experience Portal](https://help.salesforce.com/s/articleView?id=ind.psc_lpi_assistance_agent_for_employees.htm&release=264.0.0&type=5)**  
    Employees can use the LPI Assistance Agent on the Employee Experience portal to find policy information and identify the licenses, permits, and inspections that apply to their situation.
- **[Enable Agents for Employee Users](https://help.salesforce.com/s/articleView?id=ind.psc_enable_agents_for_employee_users.htm&release=264.0.0&type=5)**  
    Assign permission sets, enable org-wide preferences, create sharing rules, and activate the Public Sector agents on the Employee Experience portal so platform users can access the Complaint Resolution, Skills-Based Candidate Sourcing, and LPI Assistance agents.

#### See Also

- [Agentforce for Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_agentforce_for_public_sector_solutions.htm&language=en_US)