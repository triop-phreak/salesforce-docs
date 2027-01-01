---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43412c57be5842ab7d6ee8be5a586db995f6cb389bdadd9783c59db1dc8823ce
title: Configure a Custom Ruleset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_qs_configure_a_custom_ruleset.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_qs_configure_a_custom_ruleset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a68215ac80ca82b7df3644d2583489e7a747e136956f3046978c028adf73887e
description: You can manually configure a custom ruleset for the Individual or Unified Individual object. A custom ruleset creates unified records that meet your specific business needs and specifications.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure a Custom Ruleset

You can manually configure a custom ruleset for the Individual or Unified Individual object. A custom ruleset creates unified records that meet your specific business needs and specifications.

For Salesforce Personalization, real-time identity resolution allows you to collect data as and when there is a profile match and store details in the data graphs. This data provides deep understanding about an individual for decision targeting and to generate recommendations.

For the latest data available, you can configure real-time identity resolution for Salesforce Personalization. See [Real-Time Identity Resolution for Personalization](https://help.salesforce.com/s/articleView?language=en_US&id=mktg.mktg_admin_data_identity_resolution.htm&type=5).

These instructions refer to the standard identity resolution rulesets, which are batched as scheduled.

1. Create a ruleset. If you have a ruleset to use, skip this step.
    1. On the Identity Resolutions tab, click **New**.
    2. Select **Create New Ruleset**, and then click **Next**.
    3. Select the data space that you use for marketing, and then select **Account** or **Individual** for the Primary Data Model Object.
    4. Enter an ID for the ruleset, and then click **Next**.
        
        This 4-character ID is appended to the API name to distinguish between rulesets.
    5. Name the ruleset and save your work.
2. From the identity resolution record, create custom rules.
    1. In the Match Rules section, click **Configure**.
    2. Follow the prompts to define the rules that unify related records.
        
        If your ruleset is for the Individual object, add the [Add Recommended Rules to Your Identity Resolution Ruleset](https://help.salesforce.com/s/articleView?id=mktg.persnl_qs_add_recommended_rules_to_ir_ruleset.htm&release=264.0.0&type=5 "To get the most out of Identity Resolution, we recommend adding two custom rules to the Individual object ruleset. First, add a rule to match exact values when a lead converts to a contact. If you use web tracking on Marketing Cloud Next landing pages or a connected external site, add a rule that attributes activity to the correct unified individual.").
3. Define which object to use for personalization.
    1. From Setup, in the Quick Find box, enter Basic, and select **Basic Settings**.
    2. In the Create an Identity Resolution Ruleset section, select the Unified Individual or Unified Account object related to your ruleset.