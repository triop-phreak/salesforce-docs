---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eabba168cb5d77762d983da161da7d954226a07c881b62028495a00499b35e52
title: Candidate Sourcing with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_candidate_sourcing_with_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_candidate_sourcing_with_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7bcc8a09a5f7bb25153634b7e15a7c40a18ed37d2fa631c780b6bd031b583cc
description: Recruiters can collaborate with an AI agent to identify potential candidates for a job opening. They can also create leads for the candidates to track outreach, and send outreach emails to invite the candidates to apply for the job opening.
products:
  - Public Sector
release: "264"
---
# Candidate Sourcing with Agentforce

Recruiters can collaborate with an AI agent to identify potential candidates for a job opening. They can also create leads for the candidates to track outreach, and send outreach emails to invite the candidates to apply for the job opening.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Create an agent with one of these prebuilt subagents based on your sourcing goals:

- Candidate Sourcing: To identify candidates from the pool of past applicants
- Skill-Based Candidate Sourcing: To identify candidates based on their skillset

Automate and speed up routine recruiter tasks such as reviewing hundreds of past applications to find likely candidates for an opening and then, notify the candidates about the opening.

Recruiters can interact with the agent to complete these tasks.

Identify and reach out to potential candidates

- Find relevant application forms:
    
    The agent can find past application forms for a position with the same title as the one the recruiter is trying to fill. The agent can also filter the application forms by a recruitment stage that the recruiter specifies. For example, the agent can find all past application forms for an Analyst position that made it past the vetting stage.
- Find candidates with relevant skills:
    
    The agent scans existing person competencies and person examination records to identify candidates that match the skillsets for a job posting or the skillsets that the recruiter specifies. For example, the agent can find all candidates who have worked with regulatory filings and permit reviews.

Create leads to track outreach

After the recruiter reviews the application forms or candidate details, the agent can create unique leads for the applicants to classify them as potential candidates for the position and track outreach.

Send outreach emails

The agent can send template-based emails to potential candidates to alert them to the job opportunity and invite them to apply.

- **[Candidate Sourcing Subagents and Actions](https://help.salesforce.com/s/articleView?id=ind.psc_candidate_sourcing_agent_topic_and_actions.htm&release=264.0.0&type=5)**  
    Public Sector includes a subagent for candidate sourcing and related agent actions and flows. Add the subagent to your agent to assist recruiters with candidate sourcing.
- **[Skill-Based Candidate Sourcing Agent Actions and Subagents](https://help.salesforce.com/s/articleView?id=ind.psc_skillbased_candidate_sourcing_agent_topic_and_actions.htm&release=264.0.0&type=5)**  
    Public Sector includes a subagent for skill-based candidate sourcing and related agent actions and flows. Add the subagent to your agent to assist recruiters in finding suitable candidates by sourcing applications based on specific skills and job specializations as mentioned in the request or inferred from a referenced job posting.
- **[Considerations for Candidate Sourcing with Agentforce](https://help.salesforce.com/s/articleView?id=ind.psc_considerations_for_candidate_sourcing_with_agentforce.htm&release=264.0.0&type=5)**  
    Learn about some key factors that affect the Recruiter agent’s performance in candidate sourcing.
- **[Configure Prerequisites for Candidate Sourcing with Agentforce](https://help.salesforce.com/s/articleView?id=ind.psc_configure_prerequisites_for_candidate_sourcing_with_agentforce.htm&release=264.0.0&type=5)**  
    Before you set up the agent to assist recruiters, complete these prerequisites.
- **[Set Up Skill-Based Data and Search for the Candidate Sourcing Agent](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_skillbased_data_and_search.htm&release=264.0.0&type=5)**  
    Prepare your applicant profile data, configure the Einstein Search Retriever, and update the necessary flows and prompt templates for using the Skill-Based Candidate Sourcing subagent.
- **[Set Up the Recruiter Agent](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_the_recruiter_agent.htm&release=264.0.0&type=5)**  
    Create an agent with the Agentforce Employee Agent template. If you want to identify potential candidates for a job opening from the pool of past applicants, add the Candidate Sourcing subagent to it. Add the Skill-Based Candidate Sourcing subagent to the agent to identify potential candidates based on their skillset. Create and assign a permission set to give recruiters access to the agent.
- **[Find and Engage Potential Candidates for a New Job Position](https://help.salesforce.com/s/articleView?id=ind.psc_find_and_engage_past_applicants_for_a_new_job_position.htm&release=264.0.0&type=5)**  
    Find applicants who have the skillset that you specify, or find candidates or past application forms that are relevant to the job position that you want to fill. Create leads for the applicants to identify them as potential candidates and track outreach. Then, send emails to the candidate leads to alert them to the job opening and invite them to apply.