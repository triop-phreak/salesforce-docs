---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e2bd383e577a262afb2996a3d884aa88336631e0dbcb4869088b1e5a58a857d
title: How Contribution Analysis Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_how_contribution_analysis_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_how_contribution_analysis_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec12f206d6238a76fd8e00745425d72cb85d9b7204a81560646d0a22fe41cda2
description: When an agentic swarm closes via the Close Swarm quick action and its status changes to Closed, Contribution Analysis runs asynchronously in the background. Once complete, Contribution Analysis suggests a contribution tier for each swarm member and provides a rationale for the recommendation.
products:
  - Service Cloud
release: "264"
---
# How Contribution Analysis Works

When an agentic swarm closes via the Close Swarm quick action and its status changes to Closed, Contribution Analysis runs asynchronously in the background. Once complete, Contribution Analysis suggests a contribution tier for each swarm member and provides a rationale for the recommendation.

When determining a tier, Contribution Analysis follows these guidelines.

- Contribution Analysis assigns tiers to human participants who wrote at least one message in the swarm's Slack conversation. It skips participants without a Salesforce-Slack user mapping or a Swarm Member record on the swarm. Messages from AI agents are used as context only.
- The suggested tier is based on the member's own messages. It isn't based on role, seniority, how others describe the member, or how many messages the member posted.
- Contribution Analysis updates the AI-Selected Tier and AI Rationale fields only.
- For data protection, Contribution Analysis processes the conversation through the Einstein Trust Layer with PII masking turned on.

When contribution analysis completes, a reviewer confirms the suggested tier or changes it. When a reviewer chooses a different tier, they add a note to explain why. A reviewer is any user with Edit access on the Confirmed Tier field, typically a support manager.