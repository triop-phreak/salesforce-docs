---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 816a4c9195a66d94c0fe0dad0a1763eb882d381d915d9cfdc222895429068e6e
title: Usage and Billing for Agentforce Vibes Considerations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/einsteinfordevs/guides/files/billingnew.md
canonical_url: https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/billingnew.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e3ceb0998bd2e3651f19cc161f0de37eb8b994d3ba09dc15b162efe845d7214
---
# Usage and Billing for Agentforce Vibes Considerations

To use Agentforce Vibes, consider the supported functionality, usage, limitations, allowances, limits, and other issues.

## Enable Einstein

Both metered and unmetered usage of Agentforce Vibes requires you to enable **Einstein** in your org.
From Setup, in the Quick Find box, enter `Einstein Setup`, and then select **Einstein Setup**. Make sure that Einstein is enabled. If it isn't, select **Turn on Einstein**.

## Large Language Model Support

Agentforce Vibes supports these models. For more information about model types, see [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US&type=5).

| Usage Type            | Models Available                                                           | Notes                                                                                                                                                                                                                                                                                                                                                      |
| :-------------------- | :------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Unmetered             | GPT-5 (Included), Claude Sonnet 4.5 (Premium), Claude Sonnet 4.6 (Premium) | Limit for premium models is 2,500 requests or 36 million tokens, whichever is reached first. The Included model is subject to contractural fair use. See [Unmetered Platform Developer and Admin AI User Permission Set License](https://help.salesforce.com/s/articleView?id=platform.users_license_types_psl_unmetered.htm&type=5) for more information. |
| Flex Credit (Metered) | GPT-5, Claude Sonnet 4.5, Claude Sonnet 4.6, Claude Opus 4.5               | Opus uses Advanced prompts                                                                                                                                                                                                                                                                                                                                 |

**note:** Token usage is tracked independently of model selection. Switching between models does not reset or bypass usage limits. Flex Credit multiplier depends on the Prompt usage type defined for the selected model. See [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&type=5) for models and associated Usage Types

## Usage Types Billed by Agentforce Vibes

Agentforce Vibes uses generative AI and Data Cloud to ingest, store, and process data. You’re billed in these categories when you use Agentforce Vibes. Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage.

**tip:** This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Access Digital Wallet and start tracking your org's usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US&type=5).

### Metered Usage Via Flex Credits

To give users metered usage of Agentforce Vibes assign:

- Agentforce Platform Developer and Admin permission set license.
- Agentforce Developer and Admin Tools permission set. Or create a permission set that enables Agentforce Vibes.

| CARD | Type | DESCRIPTION |
| :--- | :--- | :--- |
| Flex Credits | Prompt Usage | Usage is calculated using Prompt Usage Types. The Prompt Usage Type (Starter, Basic, Standard, or Advanced) is determined by the large language model (LLM) used. Each Prompt Usage Type includes the processing of up to 2,000 input and output tokens. Usage is counted in 2,000-token increments and rounded up. Prompts that exceed this limit are metered as multiple Prompt Usage Types, with each additional 2,000-token increment counted separately.<br><br>For example, a prompt with a total of 6,500 input and output tokens is metered as four units of the applicable Prompt Usage Type. The Flex Credit multiplier applied to each Prompt Usage Type is defined in the current Rate Card. Tokens are units of data processed by AI models. |

For more information about Flex Credits, see [Flex Credits Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&language=en_US&type=5).

### Unmetered Usage

Usage of Agentforce Vibes is available on an unmetered basis. Unmetered usage doesn’t consume credits.
After the feature is enabled and user-access is assigned, you can give users unmetered usage of the supported feature.
To give users unmetered usage of Agentforce Vibes:

- Assign users the `Unmetered Platform Developer and Admin AI User` permission set license.
- Create a permissions set that enables the system permission, `Provides access to unmetered Agentforce Vibes and AI-powered developer and admin tools`, and assign it to users.

For more information about these permissions, see [Unmetered Agentforce for Platform AppDev Permission Set License](https://help.salesforce.com/s/articleView?id=platform.users_license_types_psl_unmetered.htm&language=en_US&type=5).
For information about assigning these unmetered permissions to users, see [Configure Unmetered User Based AI Permissions](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_unmetered_considerations.htm&language=en_US&type=5).

### Scratch Org Support for Agentforce Vibes

From Summer ’26 release onwards, you can enable unmetered access to Agentforce Vibes in scratch orgs using the `AgentforceVibesUnmeteredAccess` feature in your scratch org definition file.

**Prerequisites**

Your Dev Hub org must be enabled for unmetered Agentforce Vibes usage.

**Example scratch-def.json**

```
{
  "orgName": "My Scratch Org",
  "edition": "Enterprise",
  "features": ["AgentforceVibesUnmeteredAccess"]
}
```

Scratch orgs created with this feature have unmetered access limits as documented [here](https://help.salesforce.com/s/articleView?id=platform.users_license_types_psl_unmetered.htm&language=en_US&type=5).

### Free Limited Trial in Developer Edition

Developer Edition orgs provide limited free access to Agentforce Vibes. The limits for Agentforce Vibes in DE orgs is 110 requests or 1.5M tokens per org, whichever you hit first. This limit applies for one month, after first time use, and it doesn't refresh.

## See Also

[Agentforce Vibes Pricing](https://www.salesforce.com/agentforce/developers/vibe-coding/pricing/)
[Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&type=5)
