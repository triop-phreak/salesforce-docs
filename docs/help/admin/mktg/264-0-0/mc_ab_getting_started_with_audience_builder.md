---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d9180cf8259f0a6f1355afde96a32a178758b730cb4c33dbc354387c596d296
title: Get Started with Audience Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ab_getting_started_with_audience_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ab_getting_started_with_audience_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9beb0158fbd5f473d069ea71539341722d8dfba4052e7a09d92319e645b23de1
description: Audience Builder dynamically creates targeted audiences from contacts stored in your account based on stored attribute and behavioral values. Use these audiences to either target or exclude contacts from activities in Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Get Started with Audience Builder

Audience Builder dynamically creates targeted audiences from contacts stored in your account based on stored attribute and behavioral values. Use these audiences to either target or exclude contacts from activities in Marketing Cloud Engagement.

## Audiences

The audience represents a basic group of contacts determined by the rules and attributes associated with the audience. The audience dynamically changes the contacts included based on how these attribute and behavioral values change.

## Audience Builder Rules

Audience Builder uses rules you assign to create audiences. For example, you can create an audience that includes all contacts who live in Colorado and purchased ski equipment within the past six months. Use that audience to either send a message to those contacts regarding a new offer or to keep them from receiving a "We Miss You" message.

## Audience Builder Attributes

Contact Builder stores attribute values for each contact, and Audience Builder uses the values for these attributes to determine whether the contact appears within an audience. For example, if a contact includes a value of Phoenix for Home City, that contact appears in an audience that includes Phoenix residents. If that contact moves to another city and updates that attribute value, a refreshed version of that audience doesn’t include that contact.