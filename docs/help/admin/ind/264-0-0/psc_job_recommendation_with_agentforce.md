---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3d8e703b87c9b60f1de06500659805bb12d3cab772ab53b4970370f6660b9b8
title: Job Recommendation with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_job_recommendation_with_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_job_recommendation_with_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4870bac76ea554b6b466a136c978bd4349ad2bcdd61fdf558194efd429de04d0
description: Help applicants find relevant job openings based on their profile information, preferred location, or specified distance. The Job Recommendation Agent is an AI-powered assistant designed for your Experience Cloud site (Applicant Portal).
products:
  - Public Sector
release: "264"
---
# Job Recommendation with Agentforce

Help applicants find relevant job openings based on their profile information, preferred location, or specified distance. The Job Recommendation Agent is an AI-powered assistant designed for your Experience Cloud site (Applicant Portal).

The agent interacts with applicants through a chat interface to provide personalized job recommendations.

The agent leverages several Salesforce technologies:

- **Agentforce**: Built using an Agentforce Employee Agent template, allowing configuration and deployment within Salesforce.
- **Applicant Profile Data**: Utilizes applicant data stored in Salesforce objects (such as Person Education, Person Employment, and Person Competency) to tailor recommendations. Maintaining an up-to-date applicant profile is crucial for relevant suggestions.
- **Einstein Search and RAG**: Uses a configured Einstein Search retriever (Retrieval Augmented Generation) to find matching Recruitment Posting records based on the applicant's profile and queries.
- **Standard Flows and Actions**: Employs pre-built flows and actions, included in the Job Recommendation Subagent, to process requests, query data, format results, and interact with the user.

Public Sector provides a pre-built Job Recommendation Subagent containing the necessary flows, prompt templates, and actions for the agent to function.

- **[Configure Prerequisites for the Job Recommendation Agent](https://help.salesforce.com/s/articleView?id=ind.psc_configure_prerequisites_for_job_recommendation_agent.htm&release=264.0.0&type=5)**  
    Before you set up the Job Recommendation Agent, ensure your Salesforce org meets the requirements, assign permissions, and enable necessary features.
- **[Set Up Data and Search](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_data_and_search_for_job_recommendation_agent.htm&release=264.0.0&type=5)**  
    Prepare your applicant profile data, configure the Einstein Search Retriever, and update the necessary flows and prompt templates.
- **[Set Up the Job Recommendation Agent](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_the_job_recommendation_agent.htm&release=264.0.0&type=5)**  
    Create the agent from the template, assign user access, and deploy it to your Experience Cloud site.
- **[Job Recommendation Agent Actions](https://help.salesforce.com/s/articleView?id=ind.psc_job_recommendation_agent_actions.htm&release=264.0.0&type=5)**  
    The Job Recommendation Subagent includes several standard actions (flows and prompt templates) that enable its functionality.