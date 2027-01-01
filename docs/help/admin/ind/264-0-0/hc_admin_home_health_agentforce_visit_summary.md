---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ac6c6414aaec9a2261bb568e0255fde223a427fb4148f22d1820b287151dd18
title: Home Healthcare Visit Summaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_agentforce_visit_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_visit_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78ed92fad76e2e34d31984d30a8a1b191db49c16f377af33e1beb8acae34f316
description: Care resources access comprehensive summaries before and after patient visits by using the Field Service mobile app. These summaries improve operational productivity, ensure safe transit, and maintain continuity of care across different resources.
products:
  - Health
release: "264"
---
# Home Healthcare Visit Summaries

Care resources access comprehensive summaries before and after patient visits by using the Field Service mobile app. These summaries improve operational productivity, ensure safe transit, and maintain continuity of care across different resources.

## Pre-Visit Summary

Before beginning a home visit, care resources open the scheduled visit in their app to review a complete pre-visit summary. They can read the expanded text to understand the patient's clinical history, or initiate an audio readout to listen hands-free while driving.

Agentforce generates this audio script as a personal mini-podcast. It adopts a warm and direct voice so the care resource arrives focused and prepared. Agentforce summarizes the upcoming work order by using these specific data points:

- Patient Medical History: Active conditions, demographics, current medications, allergies, recent vitals, immunizations, and active care plans.
- Visit Context: Planned work steps, completed tasks for the current work order, and the visit schedule within the recurring maintenance plan.
- Care Resource Preferences: Specific patient requests for care resource skills, language, or gender.

## Post-Visit Summary

After a home visit, care resources build a complete post-visit summary by entering assessment data and patient notes into the home healthcare agent. This summary immediately provides the foundational pre-visit context for the next scheduled care resource. The summary includes post-visit details, previous visit conclusions, and comprehensive 360° patient data, such as care activities, observations, vitals, medications, and patient conditions. The summary also covers follow-up actions captured as work steps and tasks in the work order and the patient's clinical history.

The agent structures the post-visit summary by using three distinct data sources:

- Primary Source: Key data such as work order, work steps, and tasks to establish exactly what the care resource performed during the visit.
- Secondary Source: Agentforce conversation transcript to extract real-time clinical observations, verbal patient education, and patient responses.
- Context Source: Patient history data to add clinical background and outline follow-up actions.

## Data Grounding and Context Integration

Home Health retrieves data from the source and generates the pre-visit and post-visit summaries by using these prompt templates, subagents, actions, flows, and context definitions.

- Prompt Template
    - Generate Home Healthcare Pre-Visit Summary prompt template: Uses details from the upcoming work order, patient information, and planned work steps to create a pre-visit home healthcare summary that can be read aloud.
    - Generate Home Healthcare Post-Visit Summary prompt template: Uses details from the work order, patient information, agent conversation, and any additional instructions to create a comprehensive post-visit summary.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
        
        Note The Generate Home Healthcare Post-Visit Summary prompt template is based on the Home Healthcare Post-Visit Summary prompt template type.
- Subagent and Action
    - Home Healthcare Visit Summary subagent: Helps care resources find and review work orders and related records, draft visit documentation, and generate visit summaries during patient home visits. This subagent uses Salesforce records and approved actions to generate responses.
    - Generate Home Healthcare Post-Visit Summary action: Creates a post-visit summary of a patient's home healthcare visit based on the associated work order.
- Flows
    - Get Home Healthcare Visit Details Flow: Acts as the master flow to combine patient history, preferences, and visit details for the prompt template.
    - Get Current Home Healthcare Visit Details: Retrieves data for the current work order, work steps, and related tasks.
    - Get Past Home Healthcare Visit Details: Retrieves JSON data for completed work orders and maintenance plan details.
    - Get Patient Preferences for Home Healthcare: Gathers patient service preferences and related skill requirements.
    - Set Prompt Template for Pre-Visit Home Healthcare Summary: Assigns the pre-visit summary prompt template ID to the parent work order when a user creates or updates a Care Service Visit record.
- Context Definition
    - Patient History context definition: Retrieves patient data such as health conditions, allergies, medications, care goals, and more.