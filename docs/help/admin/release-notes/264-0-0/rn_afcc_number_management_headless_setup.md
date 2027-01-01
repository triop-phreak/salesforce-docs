---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aefdd529aa57feb4209f1141c7ce9130bd56ac44b922dc670b9395500ef57170
title: Set Up Agentforce Contact Center with Headless Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_afcc_number_management_headless_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_afcc_number_management_headless_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c88427fa6e053cd0798c1f0e93008b327f4a20ad1aecedb7bc5b51bd4ee6ec2
description: Setting up Agentforce Contact Center requires coordinating number procurement, channel creation, queue generation, and call routing assignments. The service-agentforce-contact-center-coordinate skill brings these tasks into an automated workflow that configures and deploys each part, so you can set up a working contact center faster without logging in to the Salesforce interface.
products:
  - Cross Cloud
release: "264"
---
# Set Up Agentforce Contact Center with Headless Configuration

Setting up Agentforce Contact Center requires coordinating number procurement, channel creation, queue generation, and call routing assignments. The service-agentforce-contact-center-coordinate skill brings these tasks into an automated workflow that configures and deploys each part, so you can set up a working contact center faster without logging in to the Salesforce interface.

**Where:** This change applies to Service Cloud. The service-agentforce-contact-center-coordinate skill runs in supported AI coding environments that have access to the [Salesforce Skills repository](https://github.com/forcedotcom/sf-skills/tree/main/skills).

**When:** The service-agentforce-contact-center-coordinate skill is available in the [Salesforce Skills repository](https://github.com/forcedotcom/sf-skills/tree/main/skills) as of August 27, 2026.

**Who:** Admins and developers setting up Agentforce Contact Center.

**How:** In a supported AI environment, issue natural language prompts, such as "procure a 10DLC number in the US and set up a voice channel," to run the service-agentforce-contact-center-coordinate skill. The system automatically handles the underlying Connect APIs, queue creation, and flow assignments under the hood.