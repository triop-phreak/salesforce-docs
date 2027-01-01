---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfb170b2d070d0c60008de227f7fcaed7f4421a4f53c7a9c8354fafe751f9971
title: Contribution Analysis Considerations and Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_contribution_analysis_considerations_and_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_contribution_analysis_considerations_and_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09c73cd81cea174b0f6d8ca8c0ec71070c438dd6a465240c79aaf7a75d1c4b14
description: So that you know when Contribution Analysis runs, what it costs, and what it doesn't do, review these considerations and limitations before you turn it on.
products:
  - Service Cloud
release: "264"
---
# Contribution Analysis Considerations and Limitations

So that you know when Contribution Analysis runs, what it costs, and what it doesn't do, review these considerations and limitations before you turn it on.

## Considerations

- To determine each member's suggested contribution tier, Contribution Analysis analyzes the first 1,000 messages in a swarm conversation.
- AI suggestions can be wrong. Treat each AI-selected tier as a starting point for a reviewer, not a final assessment.
- If a swarm is reopened and closed again, Contribution Analysis runs again and replaces the values of the AI-Selected Tier and AI Rationale fields.
    - If the new AI-Selected Tier differs from the previous one, the Confirmed Tier, Confirmed By, and Confirmed Date fields are cleared. To repopulate them, set the confirmed tier again.
    - If the AI-Selected Tier doesn’t change, the existing confirmation and reviewer note remain unchanged.
- After you turn on Contribution Analysis, the contribution fields aren't visible to any user until you set field-level security and add them to the layout. See [User Access on the Swarm Member Contribution Fields](https://help.salesforce.com/s/articleView?id=service.service_user_access_on_the_swarm_member_contribution_fields.htm&release=264.0.0&type=5 "When you turn on Contribution Analysis, the contribution fields are added to the Swarm Member object, but aren't visible yet. To make them visible to users, set up field-level security using permission sets.").
- If you turn off Contribution Analysis, new swarms aren’t analyzed and users can’t access contribution fields for existing or new swarms.

## Limitations

- Contribution Analysis requires Agentic Swarming in Slack. Contribution Analysis doesn’t work with swarms created with the Service Cloud for Slack App, including swarms started with the `/service-swarm-start` slash command.
- To trigger Contribution Analysis, the swarm must be closed using the Close Swarm quick action. For example, if you change the swarm status to Closed, Contribution Analysis doesn’t trigger. See [Create and Add the Close Swarm Quick Action](https://help.salesforce.com/s/articleView?id=service.service_create_and_add_close_swarm_quick_action.htm&release=264.0.0&type=5 "Create a quick action for the Close Swarm button that agents click to close a swarm on a given Salesforce object.").
- If Contribution Analysis fails after the retry, members don't get a suggested tier, and no error appears on the swarm. To determine the cause, turn on and review the debug logs in Salesforce. See [Debug Logs](https://help.salesforce.com/s/articleView?id=platform.code_debug_log.htm&language=en_US).