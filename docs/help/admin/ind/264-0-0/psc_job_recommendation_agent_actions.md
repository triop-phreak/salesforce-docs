---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6a146aad20eb9a627309f1e02f1677150d7eb083d9448565b97e06b3c21b743
title: Job Recommendation Agent Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_job_recommendation_agent_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_job_recommendation_agent_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18b1260d58763f618b0c411d853eee66dfa73ac0e06a13857142f6a68d61697e
description: The Job Recommendation Subagent includes several standard actions (flows and prompt templates) that enable its functionality.
products:
  - Public Sector
release: "264"
---
# Job Recommendation Agent Actions

The Job Recommendation Subagent includes several standard actions (flows and prompt templates) that enable its functionality.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

  
| Action | Reference Action | Description |
| --- | --- | --- |
| Find Matching Recruitment Postings | Prompt Template: Find Matching Recruitment Postings | Uses the configured retriever and applicant keywords/profile data to search for relevant Recruitment Posting records via Einstein Search. |
| Get Recommended Job Positions | Flow: Get Recommended Job Positions | Orchestrates the process of getting recommendations, potentially calling other actions or prompts. Updates the base URL for job links in the formatted output. |
| Get User's Current City | Flow: Get User's Current City | Retrieves the applicant's current city from their Party Profile Address record (Type='Current'). Used for location-based filtering. |
| Get Matching Job Locations | Flow: Get Matching Job Locations | Filters Matching Recruitment Posting Locations records based on location criteria provided by the user (for example, specific city, within a certain distance from the user's current city). |
| Format Postings as Cards | Flow: Format Postings as Cards | Formats the retrieved Recruitment Posting data into a user-friendly card format for display in the chat interface, including title, location, skill match, and link. |