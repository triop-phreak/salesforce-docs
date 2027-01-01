---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be33cadc5d16e215434bc9d58f8ef1eb984462ca5b0a62ca2b9f557b7932e7a8
title: Set Up Email-to-Case in One Guided Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_service_email_set_up_email_to_case_headless_360.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_service_email_set_up_email_to_case_headless_360.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76e4a818c2c5f25fe261802040aa1bd445ca0821eb0b33b04a66785fdda80c7b
description: Set up a standard Email-to-Case channel through one guided conversation with the Headless 360 agent. Provide a customer-facing support address and choose who owns new cases, then the agent configures the case-handling prerequisites, Email-to-Case settings, and routing address. This API-driven workflow replaces a multipage setup process and can be safely repeated for each service email address.
products:
  - Cross Cloud
release: "264"
---
# Set Up Email-to-Case in One Guided Workflow

Set up a standard Email-to-Case channel through one guided conversation with the Headless 360 agent. Provide a customer-facing support address and choose who owns new cases, then the agent configures the case-handling prerequisites, Email-to-Case settings, and routing address. This API-driven workflow replaces a multipage setup process and can be safely repeated for each service email address.

**Where:** This change applies to Service Cloud. The service-email-to-case-configure skill runs in supported AI coding environments that have access to the Salesforce Skills repository.

**When:** The skill is available in the Salesforce Skills repository as of August 28, 2026.

**Who:** Admins and developers setting up Email-to-Case.

**How:**

Ask the Headless 360 agent to set up Email-to-Case. The agent:

- Confirms the target org and checks for an existing Email-to-Case configuration.
- Prompts you for the customer-facing support address, default case owner or queue, and automated case user.
- Validates and deploys the required case settings and routing address through the Metadata API.
- Confirms that the settings and routing address were successfully deployed.
- Optionally verifies the setup by checking that a real inbound email creates a case and a linked incoming email message.

The agent creates a reusable deployment package and verification artifacts so that you can review, audit, and rerun the setup. It doesn’t use browser automation or Apex. Optionally, ask the agent to create or assign an Agentforce Service Agent for the email channel. The agent can configure the Agentforce agent to respond to inbound emails and hand unresolved cases off to the designated human case owner.