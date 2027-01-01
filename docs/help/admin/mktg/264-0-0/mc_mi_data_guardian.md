---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b24139ad6cc7ddf3ef6901b4abe1271ac0c8e549be6f126ddf59f20e06c5bad9
title: Validate Marketing Taxonomy with Data Guardian in Marketing Intelligence (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_data_guardian.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_data_guardian.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50bad9b443e7ca44abc3e8c57f7a99561e215affca16e796f5de23551aad68e8
description: Data Guardian monitors your marketing data for taxonomy drift and other data-quality issues. Create rulesets, assign each rule a priority, and confirm corrections so naming stays consistent with less manual cleanup.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Validate Marketing Taxonomy with Data Guardian in Marketing Intelligence (Beta)

Data Guardian monitors your marketing data for taxonomy drift and other data-quality issues. Create rulesets, assign each rule a priority, and confirm corrections so naming stays consistent with less manual cleanup.

Marketing data often comes from multiple channels and systems that use different naming conventions. As campaigns and taxonomies change, inconsistent values can fragment reporting and make cross-channel performance difficult to evaluate.

Data Guardian evaluates ingested data against the rulesets that you configure. When it detects an issue, it adds a violation to the **Violations** table with that rule's priority. Confirm Agentforce corrections for Google Ads and Meta Ads campaign names. For other sources, apply the suggested fixes in that platform. The violation leaves the table only after the corrected data is reingested and Data Guardian runs again.

Data Guardian calculates a confidence score from 0 to 100 for suggested fixes that satisfy the validation rule when the rule defines a naming structure. The score uses rule-based calculations to assess how closely the suggested correction matches the intended value. Higher scores indicate greater confidence in the suggested correction, while lower scores indicate that a correction requires closer review. When a suggested fix doesn't meet the scoring criteria, the **Confidence** field is empty.

Filter the **Violations** table by confidence to focus on higher-confidence fixes. We recommend a confidence threshold of 80. Regardless of the confidence score, review all suggested corrections before applying them.

For example, campaigns from a selected source encode the product in the campaign name. Names that don't follow the convention omit the product in reports, so performance looks weaker than it is. Data Guardian flags those names. After you confirm the correction or apply it in the source platform and the updated data is ingested and validated again, reports include the product values.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mi-264-0-0-production-enus/28f3fece-62bc-417f-baf3-c55ed380fd5c/images/icon_note.png)

Note Data Guardian Agent is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the customer's sole discretion.

- **[Configure a Ruleset in Data Guardian (Beta)](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_data_guardian_ruleset_create.htm&release=264.0.0&type=5)**  
    Define a ruleset with structure and position rules so Data Guardian can validate naming conventions in a data space and source dimension. Configure the ruleset yourself, or use Agentforce to draft it from your existing data.
- **[Review Data Health and Fix Violations in Data Guardian (Beta)](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_data_guardian_fix_violations.htm&release=264.0.0&type=5)**  
    Review naming violations in the Data Health tab after your rulesets run. Select the issues that you want Agentforce to fix, and then confirm the corrections.

#### See Also

- [Limits in Marketing Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_limits.htm&release=264.0.0&type=5 "Check the maximums for Harmonization, Data Pipelines, and Data Guardian before you configure or update your setup. Use these maximums to plan your work.")