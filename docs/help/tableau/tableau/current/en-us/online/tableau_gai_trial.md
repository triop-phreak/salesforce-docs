---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e750ad08726ffbc40ef6242ccab8f78c35a3cbf04c0101e8f2aa945a248e4f72
title: Try Tableau Agent in Pulse
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/tableau_gai_trial.md
canonical_url: https://help.tableau.com/current/online/en-us/tableau_gai_trial.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ff15ad6d1e39880d668f1736e7f7d3e883dca3b734b8ed6cc229602e31d6faf
description: Try Tableau Agent in Pulse for a limited time on an existing Tableau Cloud site.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Try Tableau Agent in Pulse

**Note:** Enhanced Q&A (Discover) has been renamed to Tableau Agent in Pulse. The functionality remains the same. Only the name has changed. You'll see the name change in upcoming releases.

Try AI is a 60-day trial of select Tableau Agent features for existing Tableau Cloud sites. Tableau Agent in Pulse is included in this trial. With Tableau Agent in Pulse, your users have a conversational way to explore groups of metrics and get insights. During the trial, there’s no limit to the number of questions that your users can ask. For more information about Tableau Agent in Pulse, see [Ask Questions and Discover Insights in Tableau Pulse](https://help.tableau.com/current/online/en-us/pulse_ask_discover_qa.htm).

Outside of the trial, Tableau Agent in Pulse requires a Tableau+ license edition. After the trial ends, contact your sales representative to purchase a Tableau+ license edition and give your users continued access.

Try AI is the only way to test Tableau Agent in Pulse on an existing Tableau site. Try AI doesn't provide access to other AI in Tableau features, such as Tableau Agent in web authoring or Tableau Agent in Dashboards. The only way to test those AI in Tableau features is with a trial of a new Tableau Cloud site. There isn’t a way to test those features on an existing Tableau site. For more information, see [Turn on AI in Tableau with a Tableau Cloud new site trial](https://help.tableau.com/current/online/en-us/setup_tabAI_site_setting.htm#GenAI_trial).

The two additional AI in Tableau features for Tableau Pulse are insight summaries and semantic matching when asking questions. These features are available without a Tableau+ license edition, so you don’t need Try AI to turn them on.

## How AI in Tableau protects your data

Tableau Agent in Pulse is built on top of the Salesforce Einstein Trust Layer, which keeps your data secure. Additionally, Tableau Agent in Pulse uses Azure OpenAI to ensure data residency and geoscaling. The Einstein Trust Layer detects sensitive data such as personally identifiable information (PII) and automatically masks that PII before sending prompts to the large language model (LLM). Your data isn't retained by the LLM provider or used to train the LLM. To learn more about how AI in Tableau secures your data, see [AI in Tableau and Data Usage](https://help.tableau.com/current/tableau/en-us/tableau_gai_data.htm), [AI in Tableau and Trust](https://help.tableau.com/current/tableau/en-us/tableau_gai_einstein_trust.htm), and [AI in Tableau and the Einstein Trust Layer](https://help.tableau.com/current/tableau/en-us/tableau_gai_einstein_trust_layer.htm).

The Einstein Trust Layer collects prompt and response data as well as feedback data. This information is stored securely in Salesforce Data 360 for audit purposes but isn’t shared with the LLM provider. To learn about the data that the Einstein Trust Layer collects, see [About Generative AI Audit and Feedback Data](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_feedback_about.htm&type=5).

## Start your trial of Tableau Agent in Pulse

Before starting the trial, make sure that Tableau Pulse is already set up on your site. To learn how to turn on Tableau Pulse, see [Set Up Your Site for Tableau Pulse](https://help.tableau.com/current/online/en-us/pulse_set_up.htm).

There’s no way to pause the trial after it starts. Even if you turn off Tableau Agent in Pulse or turn off Tableau Pulse entirely, the trial continues to run.

1. On the Tableau Cloud navigation panel, select Settings.
2. Under AI in Tableau > Try AI, select Start Free Trial. Starting the trial turns on Tableau Agent in Pulse as well as Tableau Agent in Tableau Prep for your site. For more information about Tableau Agent in Tableau Prep, see [Get Started with Tableau Agent](https://help.tableau.com/current/prep/en-us/prep_einstein.htm#launch-tableau-agent).
3. At the top of the settings page, select Save.

There's no further configuration required for the trial. AI in Tableau is powered by Einstein generative AI in Salesforce, but you don’t need to connect your Tableau site to Salesforce for the duration of the trial. The trial automatically connects to a shared Salesforce org, which is the same way that Tableau Pulse insight summaries are powered.

### Next steps after the trial ends

Users lose access to Tableau Agent in Pulse when the trial ends. If users interact with old email digests that have links to Tableau Agent in Pulse, those links will no longer launch the Tableau Agent in Pulse experience. During the trial, when Tableau Agent in Pulse answers a question, it automatically creates metrics and suggests that users follow those metrics. Users do retain access to any metrics that are created during the trial.

You can purchase a Tableau+ license edition to give your users continued access to Tableau Agent in Pulse. If you purchase a Tableau+ license edition, you’ll be provisioned with a dedicated Salesforce org to power Tableau Agent in Pulse. At that point, you’ll connect your Tableau site to your dedicated Salesforce org. For information about setting up your Salesforce org and connecting it to Tableau after the trial, see [Configure Tableau Cloud sites for AI](https://help.tableau.com/current/online/en-us/setup_tabAI_site_setting.htm#GenAI_config_SF_Tab).

## Limit the trial to specific user groups (optional)

By default, Tableau Agent in Pulse is available for all users on your site. If you want only a subset of your users to be able to test Tableau Agent in Pulse, limit access to specific user groups.

1. On the Tableau Cloud navigation panel, select Settings.
2. Under AI in Tableau > AI Settings by Feature, select the Actions (...) menu for Tableau Agent in Pulse: Uncover deeper insights with conversational analytics.
3. Select User Access.
4. Select the user groups to limit access to, then select Apply.
5. At the top of the settings page, select Save.

## Onboard your users

For your users to get the most out of Tableau Agent in Pulse, make sure that they're following metrics that they can explore, and help them understand the types of questions that they can ask.

- For information about creating metric definitions and metrics, see [Create Metrics with Tableau Pulse](https://help.tableau.com/current/online/en-us/pulse_create_metrics.htm).
- For information about adding followers to metrics, see [Manage followers](https://help.tableau.com/current/online/en-us/pulse_create_metrics.htm#Manage).
- For information about how to access Tableau Agent in Pulse, see [Explore groups of metrics with Tableau Agent in Pulse](https://help.tableau.com/current/online/en-us/pulse_ask_discover_qa.htm#Explore).
- For information about the types of questions that Tableau Agent in Pulse can answer, see [Example questions for Tableau Agent in Pulse](https://help.tableau.com/current/online/en-us/pulse_ask_discover_qa.htm#example-questions).