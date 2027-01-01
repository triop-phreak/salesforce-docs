---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0facf937479537150835ccfda33c6e321d8a5bcc6931026bc8d955f71e3dd192
title: Calculated Affinities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_calculated_affinities.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_calculated_affinities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d51878d0df03103a4eb59d706843fac290e13ee9dc5d1ef6fc168ac85539bba7
description: Calculated affinities enable you to gauge an individual’s interest in objects and their selected attributes. The output of a calculated affinity provides a numerical score to indicate preference. Personalization uses this value in segmentation, decision targeting, recommendation filtering, and when grounding Salesforce AI Agents to improve decision-making, enhance personalized output, and build trust.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Calculated Affinities

Calculated affinities enable you to gauge an individual’s interest in objects and their selected attributes. The output of a calculated affinity provides a numerical score to indicate preference. Personalization uses this value in segmentation, decision targeting, recommendation filtering, and when grounding Salesforce AI Agents to improve decision-making, enhance personalized output, and build trust.

- **[Using Calculated Affinities](https://help.salesforce.com/s/articleView?id=mktg.persnl_calculated_affinities_using.htm&release=264.0.0&type=5)**  
    Calculated affinities (CAs) measure characteristics that indicate a natural interest in or liking of an object. You can create real-time calculated affinities, and use them with personalization decision targeting rules, segments, and recommendation filters, to generate highly-focused personalized content based on customer preferences.
- **[How Affinities are Calculated](https://help.salesforce.com/s/articleView?id=mktg.persnl_calculated_affinities_how_calculated.htm&release=264.0.0&type=5)**  
    Personalization uses a standard summation model when calculating affinity. This model uses various factors that dictate affinity scoring output.
- **[Configure a Real-Time Calculated Affinity](https://help.salesforce.com/s/articleView?id=mktg.persnl_calculated_affinities_rt_configure.htm&release=264.0.0&type=5)**  
    Define calculated affinity within specific boundaries. These boundaries include the selected data space, objects, and fields that you want to calculate affinity against, and within a defined engagement timeframe. You also specify the strength of an engagement signal, and the relative impact the signal has when calculating the affinity.