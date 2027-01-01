---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4581bb2fd73ee9b895b30b8be4b46e6d1dd84d8940c4d58faecabb6657dde25a
title: Deliver Personalized Recommendations to Your Experience Cloud Site Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_deliver_personalized_recommendations_to_your_experience_cloud_site_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_deliver_personalized_recommendations_to_your_experience_cloud_site_users.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0dbf920dcfac9e58f72faef2fcd600b26dfdfc77c44c717bae59011ea7953ba3
description: Deliver personalized greetings, prompt suggestions, and recommendations to authenticated users. The recommendations are based on engagement data that Data 360 captures from your Experience Cloud site.
products:
  - Cross Cloud
release: "262"
---
# Deliver Personalized Recommendations to Your Experience Cloud Site Users

Deliver personalized greetings, prompt suggestions, and recommendations to authenticated users. The recommendations are based on engagement data that Data 360 captures from your Experience Cloud site.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Enterprise, Performance, Unlimited, and Developer editions with Foundations. Available on:

- Aura Experience Cloud sites that use Build Your Own Template
- LWR Experience Cloud sites that use Build Your Own Template

**Who:** Available to admins who configure Data Cloud and personalization and to authenticated users who receive personalized experiences.

**Why:** Interactions on the Experience Cloud site, such as page views, prompt queries, and tile clicks, generate engagement signals that Data 360 stores in its engagement data model objects. These signals drive personalized recommendations for users. Personalization supports:

- AI-generated greeting messages based on engagement history
- Suggested prompts and actions before users submit a request
- A primary CTA tailored to the user’s most relevant next step

Admins configure personalization points in Salesforce Personalization and reference them in Agentforce Orchestrator configurations so the system can return relevant recommendations during site interactions. Admins also configure prompt templates in Agentforce Orchestrator to generate AI-based greeting messages shown to users based on their engagement context.

**How:** Configure engagement capture in Data 360 and create profile and item data graphs. Then, set up personalization points in Salesforce Personalization and reference them in Agentforce Orchestrator.