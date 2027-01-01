---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e95a6fc564ec3996eb39425eccaf5b0f2f1301d156cd4e3cf5d6666bc869cf14
title: Considerations for Agentforce for Energy & Utilities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_considerations_for_agentforce_for_energy_utilities.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_considerations_for_agentforce_for_energy_utilities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19e53079dd4148dfec9f1ac62f3004180e978e5a560c9b3057b4098ed37d116e
description: Review the supported large language models (LLMs), languages, trust capabilities, and usage billing considerations before you set up and use Agentforce for Energy & Utilities.
products:
  - Energy and Utilities
release: "264"
---
# Considerations for Agentforce for Energy & Utilities

Review the supported large language models (LLMs), languages, trust capabilities, and usage billing considerations before you set up and use Agentforce for Energy & Utilities.

## Supported LLMs and Locales

Agentforce for Energy & Utilities supports select large language models (LLMs) and routes requests through the LLM gateway. It supports specific languages and locales.

## The Einstein Trust Layer

The solution integrates with the Einstein Trust Layer to ensure data security and privacy.

- **LLM Data Masking**: The trust layer identifies and masks sensitive data, such as personally identifiable information (PII) and payment card industry (PCI) data, in prompts before sending them to the LLM. This data masking prevents sensitive data exposure to the LLM and keeps CRM data secure within Salesforce.
- **Zero Data Retention**: Salesforce partners with third-party LLM providers to enforce a zero-data retention policy. Under this policy, no data is used for model training, retained by third-party LLMs, or reviewed by humans.
- **Toxicity Detection**: The trust layer identifies and classifies toxic content. Toxic content refers to content containing violent, abusive, hateful, or sexual language, imagery, or themes that carry a risk of harm to individuals or groups.

## Usage and Billing

- **Consumption Tracking**: You can monitor and track usage credit consumption through Digital Wallet in Setup.
- **Billing Types**: Depending on your agent type, customers choose between Conversations and Flex Credits for consumption billing Flex Credits are the required usage type for employee-facing agents.