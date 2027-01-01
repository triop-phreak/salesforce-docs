---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 849ad58659f0cf8460817797b58457b5c8361c2b87915310b2ea3f792eb6aedd
title: Define and Customize Promotions with an AI Coding Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tpm_customize_promo_ai_assistant.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tpm_customize_promo_ai_assistant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e47e6ce40a0344cfad0a671272f29057c30c3e79d35a7e42f2510b20f2c6290
description: Use natural-language instructions in a supported AI coding environment such as Claude Code to configure how Salesforce creates, updates, and copies promotions through the Promotion Business Object API. This automation replaces manual workflow creation, entity registration, and JSON editing, which prevents namespace-prefix and payload errors. Your key account managers can launch promotions faster, apply configurations consistently, and avoid planning errors.
products:
  - Cross Cloud
release: "264"
---
# Define and Customize Promotions with an AI Coding Assistant

Use natural-language instructions in a supported AI coding environment such as Claude Code to configure how Salesforce creates, updates, and copies promotions through the Promotion Business Object API. This automation replaces manual workflow creation, entity registration, and JSON editing, which prevents namespace-prefix and payload errors. Your key account managers can launch promotions faster, apply configurations consistently, and avoid planning errors.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, Einstein 1, and Agentforce 1 editions of Consumer Goods Cloud with Trade Promotion Management and requires an installed Consumer Goods Cloud package.

**Who:** To use this feature, administrators and builder personas must have authenticated Salesforce CLI access and permissions to deploy Apex, run anonymous Apex, and access the Promotion Business Object API.

**How:** Describe the configuration you want. The AI assistant first runs preflight checks. These checks verify Salesforce CLI access and Salesforce organization connectivity, validate your sales organization code, confirm the Trade Promotion Management license and required permission set, and detect the organization's namespace prefix. The assistant then requests your inputs, generates and deploys the Apex, and integrates the steps into your create, update, or copy workflow. The assistant structures each REST payload correctly before execution, and verifies API changes through headless REST calls.