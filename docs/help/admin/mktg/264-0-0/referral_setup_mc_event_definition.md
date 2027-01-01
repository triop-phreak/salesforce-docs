---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c49334f59fa9473ecae1fa84fee970ecab782390650a2d64ce39e4020edbd84
title: Prerequisite to Activate Referral Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_setup_mc_event_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_setup_mc_event_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f1b7ea9468b11942b065290dfccb159a32f4bb815b88b13589fe401e7d39dcd
description: To automatically create marketing journeys for active referral promotions, the connected Marketing Cloud Engagement instance requires at least one event definition. Before marketing managers design and activate promotions, create an event definition in the connected Engagement instance.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Prerequisite to Activate Referral Promotions

To automatically create marketing journeys for active referral promotions, the connected Marketing Cloud Engagement instance requires at least one event definition. Before marketing managers design and activate promotions, create an event definition in the connected Engagement instance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

## Create Event Definition Programmatically

To create an event definition in Engagement by using REST API, see [POST /interaction/v1/eventDefinitions](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_interaction/createEventDefinition.html).

## Create Event Definition Declaratively

Create an event definition in the connected Engagement instance by creating a placeholder journey. To create a journey declaratively in Engagement, see [Journeys and Messages](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_journey_builder.htm&language=en_US).