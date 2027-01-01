---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e20835a4e6d55c2acbc9c29ff0f87b21d201f07bcba78b48a07a124296f014ef
title: Capture More Relevant Engagement Data for Evaluation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_persnl_added_es_filter_operators.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_persnl_added_es_filter_operators.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: faf0ef743642c6ce81925894fa72f8b62735a5b67042698075b03eb072d70be6
description: We’ve enhanced engagement signal filtering to include a variety of filter operators. These operators enable you to more easily evaluate only relevant engagement data for custom objectives, attribution models, and experiments.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Capture More Relevant Engagement Data for Evaluation

We’ve enhanced engagement signal filtering to include a variety of filter operators. These operators enable you to more easily evaluate only relevant engagement data for custom objectives, attribution models, and experiments.

**Where:** These changes apply to Salesforce Professional, Enterprise, Unlimited, and Developer editions with the Salesforce Personalization add-on.

**How:** When defining filters to better identify specific engagements, create one or more filter conditions for the engagement signal to include only the information you want to evaluate. For example, use the Has Value operator with the Email Engagement DMO to include only events where an engagement channel is provided, or define the Is Test Send field as Not Equal To the value True to exclude test emails.

#### See Also

- [_Salesforce Help_: Configure an Engagement Signal](https://help.salesforce.com/s/articleView?id=mktg.persnl_engagement_signals_configure.htm&language=en_US)