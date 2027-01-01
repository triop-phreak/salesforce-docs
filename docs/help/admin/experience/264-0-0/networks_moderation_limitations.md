---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e553c492f103dc522a36f11fbf7bfe173edd74bed56e19efa3ab3193214470c1
title: Experience Cloud Site Moderation Limits and Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_moderation_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_moderation_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a39061dc08d8c6f44a0738a51f658608ee5e5cb4bc1b0e50beeee3e6897d1dea
description: Moderation limits ensure that your Experience Cloud site performs optimally.
products:
  - Experiences
release: "264"
---
# Experience Cloud Site Moderation Limits and Limitations

Moderation limits ensure that your Experience Cloud site performs optimally.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Criteria Limits

- Your org can have up to 30 keyword list criteria. This limit is per org, not per Experience Cloud site.
- Your org can have up to 100 member criteria. This limit is per org, not per Experience Cloud site.

## Rule Limits and Limitations

- Each content rule can have up to 3 keyword criteria and 10 member criteria. And each rate rule can have up to 10 member criteria.
- Moderation rules apply only to feed posts, comments, and polls. Moderation rules don’t apply to topics that are created.

## Audit Limitations

Changes to a feed item’s status aren’t included in the Insights report.