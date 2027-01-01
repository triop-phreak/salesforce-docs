---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d3e48a35d9788e0029e57bc4d531fd495f9055f2a8fe243fa640434adb9fae0
title: How Einstein Attribution Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_einstein_attribution_how_it_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_einstein_attribution_how_it_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee52cc8fe7af2e4f22025717409497fe2049570669f85f6107ca9456b1baec03
description: The Einstein Attribution model is based on a concept borrowed from cooperative game theory called the Shapley Value. The Shapley Value calculates the contribution of each player in a cooperative game, where players use different skill sets to achieve a collective reward. We adapt this method for marketing attribution by distributing an opportunity amount among the campaigns that are associated with the opportunity.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# How Einstein Attribution Works

The Einstein Attribution model is based on a concept borrowed from cooperative game theory called the Shapley Value. The Shapley Value calculates the contribution of each player in a cooperative game, where players use different skill sets to achieve a collective reward. We adapt this method for marketing attribution by distributing an opportunity amount among the campaigns that are associated with the opportunity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Advanced</strong> and <strong>Premium</strong> Editions</span> with Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, or <strong>Unlimited</strong> Edition</td></tr></tbody></table>

Einstein uses your historical data to identify common journeys that users take. It scans a collection of campaigns that influenced an opportunity and assigns a marginal contribution amount to each touchpoint. The model averages that amount across every possible sequence of touchpoints. This sequencing allows the model to identify a more accurate contribution amount, instead of just reiterating a touchpoint’s position in the journey.

## Analyzing Touchpoints

Touchpoints include tracked engagement activities on an Account Engagement prospect or a Sales Cloud campaign member. An engagement activity is one that represents a person’s interest, for example an email open, email click, form submission, or event attendance.

Campaign members whose status is Responded are included in the model. However, since attribution also uses Account Engagement visitor activities in its calculations, it’s possible for records to appear in reports whose status isn’t Responded. The report doesn’t contain Account Engagement activities that are tracked but that don’t indicate engagement, such as invitations and sent emails.

## Associating Campaigns

Sales Cloud often uses the Opportunity Contact Role to link campaigns and opportunities. However, users don’t always create this reference, which means you don’t get all the campaign attribution data you need.

To fill this gap, Einstein Attribution creates virtual opportunity contact roles for use in its models. We analyze tasks, emails, and events on your opportunities, and then we extract the contacts who are involved in them. If that isn’t sufficient, we extrapolate relationships via a prospect’s email domain. These methods reveal more relationships and provide more data, but you don’t have to change anything.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Although Einstein Attribution works with Campaign Influence object, the attribution model doesn’t use any auto-association rules that have been set up.

## Tuning the Model

Two tuning settings are available to help you align Einstein Attribution to your business: time frame and success milestone. By default, the model scans campaign and opportunity relationships up to 6 months prior to opportunity creation.

With time frame, you identify the period to track prospect and campaign member activities. The success milestone setting allows you to choose an active opportunity stage, which indicates that an opportunity is successful, or converted. The Data-Driven Model considers all journeys that reached that success milestone and identifies the contribution of each campaign along the way.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example To find out what’s most effective in encouraging annual renewals, you might set the time frame to 12 months and select a custom stage, such as Renewed.