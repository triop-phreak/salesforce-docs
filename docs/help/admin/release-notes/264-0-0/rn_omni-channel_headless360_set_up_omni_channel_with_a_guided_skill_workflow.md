---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7619121f88a2ebcfe420a4200ac421eb21c246f213b0e8a557b680a38010ad4
title: Set Up Omni-Channel with a Guided Skill Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_omni-channel_headless360_set_up_omni_channel_with_a_guided_skill_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_omni-channel_headless360_set_up_omni_channel_with_a_guided_skill_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd4d1500514157a8cb005966a5c3b1485140399356ff9a7f3281f2ed327a9741
description: Set up Omni-Channel faster with the service-omni-channel-setup-coordinate skill, which guides you through configuring routing, queues, users, presence statuses, permissions, and supervisor access in one workflow. The skill detects and reuses your existing configuration and creates what's missing where supported.
products:
  - Cross Cloud
release: "264"
---
# Set Up Omni-Channel with a Guided Skill Workflow

Set up Omni-Channel faster with the service-omni-channel-setup-coordinate skill, which guides you through configuring routing, queues, users, presence statuses, permissions, and supervisor access in one workflow. The skill detects and reuses your existing configuration and creates what's missing where supported.

**Where:** This change applies to Service Cloud. The service-omni-channel-setup-coordinate skill runs in supported AI coding environments that have access to the Salesforce Skills repository. The service-omni-channel-setup-coordinate skill calls several other Omni-channel skills for example, service-omni-base-settings-configure for core settings, service-omni-queue-routing-config-deploy for queue routing, and service-omni-presence-status-deploy for presence setup. All the other Omni-Channel skills can be called individually as well.

**When:** The skill is available in the Salesforce Skills repository as of September 4, 2026.

**Who:** Admins and developers who set up and manage Omni-Channel.

**How:** In a supported AI coding environment connected to your Salesforce org, with access to the Salesforce Skills repository, run the service-omni-channel-setup-coordinate skill or a specific Omni-Channel skill and respond to the prompts.

The guided workflow can enable Omni-Channel settings and configure agents, supervisors, service channels, routing configurations, queues, queue membership, presence statuses, permissions, and the Command Center for Service. For Case and VoiceCall, it can also create and activate record-triggered queue-based or skills-based routing flows. The skill reuses and reconciles existing resources to help prevent duplicate configuration.

For Incident and MessagingSession, the skill verifies and adopts existing routing configuration, but it doesn’t create a missing queue, routing configuration, or routing flow.

#### See Also

- [_Salesforce Help:_GitHub repo: Salesforce Skills repository](https://github.com/forcedotcom/sf-skills/tree/main/skills)