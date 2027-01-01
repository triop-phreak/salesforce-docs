---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18ad033030fbbd527f1a0deff53ea81553ec4ada53d4966f1aecd3791e33f616
title: Resolve Every Issue in a Case with Multi-Intent Article Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_service_multi_intent_recommendations.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_service_multi_intent_recommendations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 965e6675ee874200aecf9c40e2ddbc3e361f8cf73e008cb9004c58a817f144c3
description: Agentforce Article Recommendations for Cases now identifies up to three distinct intents when a case raises more than one problem. Agentforce builds a targeted search for each intent, and merges the results into a ranked list of articles for your agents to use in their response. Previously, a single search query built from the whole case let the most prominent topic crowd out articles for other issues the customer mentioned.
release: "264"
---
# Resolve Every Issue in a Case with Multi-Intent Article Recommendations

Agentforce Article Recommendations for Cases now identifies up to three distinct intents when a case raises more than one problem. Agentforce builds a targeted search for each intent, and merges the results into a ranked list of articles for your agents to use in their response. Previously, a single search query built from the whole case let the most prominent topic crowd out articles for other issues the customer mentioned.

**Where:** This change applies to Lightning Experience in orgs with Data Cloud provisioned and Agentforce Article Recommendations for Cases already enabled.

**When:** Multi-Intent Detection becomes available only after Salesforce activates it in your org. If you don't see the **Enable Multi-Intent Detection** toggle in Setup, contact your Salesforce account team to confirm activation.

**How:** In Setup, go to Service > Service Cloud Einstein > Article Recommendations for Cases, and confirm that you’re using the **Get Recommendations on Cases** flow. Turn on **Enable Multi-Intent Detection**, then save your changes.

Multi-Intent Detection isn't available in orgs using the **Get Generative AI Recommendations for Cases** flow instead.