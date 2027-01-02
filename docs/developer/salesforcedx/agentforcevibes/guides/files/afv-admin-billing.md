---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab572ef11c1e8143b7f7617535c13b16bbc77161a14e645c7d15636f470715de
title: Usage and Billing for Agentforce Vibes Considerations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/agentforcevibes/guides/files/afv-admin-billing.md
canonical_url: https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-admin-billing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3c26fe102b26ed463a9aacc90ac69e2f4ce0065c979b8554951ffb74e43c5b0
products:
  - Agentforce
---
# Usage and Billing for Agentforce Vibes Considerations

To use Agentforce Vibes, consider the supported functionality, usage, limitations, allowances, limits, and other issues.

## Free Vibes

Eligible Salesforce orgs, including Developer Edition orgs, get a shared daily allowance for Agentforce Vibes chat. Eligible chat requests use this allowance first. When the allowance runs out, what happens next depends on your access.

For daily limits and what happens after you reach them, see [Build Every Day for Free with Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-free-tier.md).

## Large Language Model Support

Agentforce Vibes currently supports these models and adds support for new models on an ongoing basis.. For more information about model types, see [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US&type=5).


| Usage Type | Models Available | Notes |
| :--- | :--- | :--- |
| Unmetered: **Included Models** | GPT 6.0 Luna and GPT 5 | Subject to contractual fair use. See [Unmetered Platform Developer and Admin AI User Permission Set License](https://help.salesforce.com/s/articleView?id=platform.users_license_types_psl_unmetered.htm&type=5) for current usage limits.  |
| Unmetered: **Premium Models** | Claude Sonnet 5, and Claude Sonnet 5.5 (Default) | Limit of 3,600 requests or 50 million tokens per user per org, whichever is reached first. Limits reset every 30 days after first use. Once the limit is reached, you can switch to Flex Credit (Metered) usage or use an Included model. See [Unmetered Platform Developer and Admin AI User Permission Set License](https://help.salesforce.com/s/articleView?id=platform.users_license_types_psl_unmetered.htm&type=5) for more information. |
| Flex Credit (Metered) | Claude Sonnet 5, Claude Sonnet 5.5 (Default), Claude Opus 4.8, Claude Opus 5, Claude Opus 5.5, GPT 5.4, GPT-6 Luna, and GPT 6.1 Sol | See [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&type=5) for information about Usage type. |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |

**note:** Token usage is tracked independently of model selection. Switching between models does not reset or bypass usage limits. Flex Credit multiplier depends on the Prompt usage type defined for the selected model. See [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&type=5) for models and associated Usage Types.

**note:** Users without the Unmetered SKU can access all supported models via Flex Credits.

## Usage Types Billed by Agentforce Vibes

Agentforce Vibes uses generative AI and Data Cloud to ingest, store, and process data. You’re billed in these categories when you use Agentforce Vibes. Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage.

**tip:** This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Access Digital Wallet and start tracking your org's usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US&type=5).

### Metered Usage Via Flex Credits

Metered usage of Agentforce Vibes is billed via Flex Credits. To assign the required licenses and permission sets to users, see [Set Up Entitlement for Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-entitlement-setup.md).

| CARD         | Type         | DESCRIPTION                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| :----------- | :----------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Flex Credits | Prompt Usage | Usage is calculated using Prompt Usage Types. The Prompt Usage Type (Starter, Basic, Standard, or Advanced) is determined by the large language model (LLM) used. Each Prompt Usage Type includes the processing of up to 2,000 input and output tokens. Usage is counted in 2,000-token increments and rounded up. Prompts that exceed this limit are metered as multiple Prompt Usage Types, with each additional 2,000-token increment counted separately. For example, a prompt with a total of 6,500 input and output tokens is metered as four units of the applicable Prompt Usage Type. The Flex Credit multiplier applied to each Prompt Usage Type is defined in the current [Rate Card](https://www.salesforce.com/agentforce/rates/). Tokens are units of data processed by AI models. |

For more information about Flex Credits, see [Flex Credits Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&language=en_US&type=5).

### Unmetered Usage

Usage of Agentforce Vibes is available on an unmetered basis. Unmetered usage doesn't consume credits. To assign the required licenses and permission sets to users, see [Set Up Entitlement for Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-entitlement-setup.md).

For more information about these permissions, see [Unmetered Agentforce for Platform AppDev Permission Set License](https://help.salesforce.com/s/articleView?id=platform.users_license_types_psl_unmetered.htm&language=en_US&type=5).
For information about assigning these unmetered permissions to users, see [Configure Unmetered User Based AI Permissions](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_unmetered_considerations.htm&language=en_US&type=5).

### Scratch Org Support in Agentforce Vibes

For information about Scratch Org support in Agentforce Vibes see [Use Agentforce Vibes in Scratch Orgs](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-scratch-orgs.md)

### Understand Sandbox Billing

For paid Agentforce Vibes usage in a sandbox, your assigned access determines how Salesforce tracks your usage.

- **Metered usage with Flex Credits.** Metered sandbox requests draw from the associated production org's Flex Credit entitlement. The same rates apply in sandboxes and production. Use Digital Wallet to see usage by org.
- **Unmetered usage.** If your sandbox has the required licenses from production, an admin can assign unmetered access to users in that sandbox. Salesforce tracks the premium-model allowance separately for each user in each sandbox. Follow your Salesforce agreement for how purchased seats apply across production and its associated sandboxes.

See [Assign Licenses for Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-entitlement-setup.md) for setup and [Access Usage Metrics](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-admin-usage-metrics.md) for reporting.

## See Also

[Agentforce Vibes Pricing](https://www.salesforce.com/agentforce/developers/vibe-coding/pricing/)

[Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&type=5)

[Report On Usage by Feature With Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_report_usage_by_feature.htm&type=5)
