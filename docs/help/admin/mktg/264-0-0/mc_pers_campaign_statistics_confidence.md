---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db65babf5a6979f0836d12786cb0055a7f02c01d61da0e70f0d3ca1b2538bbd9
title: Confidence Explained in Campaign Statistics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_campaign_statistics_confidence.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_campaign_statistics_confidence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cbe9aa824210359d9032251d6c964ae323c9cf09edecf5cbaf7475223d78c73
description: Confidence on the Campaign Statistics screen refers to the term statistical confidence. It’s a measure of how sure you are of your results from an A/B test. It isn’t a measure of how effective a campaign was, but a measure of how certain you can be with the campaign’s displayed impact.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Confidence Explained in Campaign Statistics

Confidence on the Campaign Statistics screen refers to the term statistical confidence. It’s a measure of how sure you are of your results from an A/B test. It isn’t a measure of how effective a campaign was, but a measure of how certain you can be with the campaign’s displayed impact.

## Bayesian Statistics

The numbers you see in Campaign Statistics are reported based on mathematical and statistical concepts from Bayesian statistics. The data provided for your Personalization campaign only has a confidence rating when both the test and control groups have 35 goal completions.

## Example

A test group is a group of visitors who see a campaign experience they qualify for. A control group is a group of visitors who don’t see a campaign they qualify for. Suppose you publish a campaign with 50% of your visitors in the test group and 50% in the control group. After 2 weeks of running the campaign, you see these conversion rates each day:

![Confidence in campaign statistics](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/mc_personalization/images/mc_pers_campaign_statistics_confidence.png)

Conversion rates vary each day. Some days conversions are higher, and other days conversions are lower.

The test group has a higher conversion rate than the control group. And the average for the test group is much higher than the average for the control. Also, control group conversion rates range from a minimum of 0 and a maximum of 0.5. In contrast, the test group has a minimum of 0.6, so it never falls into the control group’s conversion rate range. Because there’s no crossover between test and control conversion, there’s high confidence that the test group has a higher conversion rate than the control group.