---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04c12dda742866920e0c198683ab5853e8978f9f448bc623987093779a6af17e
title: Keep up with the Latest Agentforce Vibes Extension Enhancements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tools_afv_enhancements.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tools_afv_enhancements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08d3c7658b8ec3b91c5caeb9bbb7297280d0dbd1008a3226cba79041d96bc682
description: Stay up to date with recent Agentforce Vibes Extension enhancements.
products:
  - Cross Cloud
release: "264"
---
# Keep up with the Latest Agentforce Vibes Extension Enhancements

Stay up to date with recent Agentforce Vibes Extension enhancements.

**Where:** These changes apply to Agentforce Vibes Extension version 4.0 and later.

**How:** Read the [weekly release notes](https://marketplace.visualstudio.com/items/salesforce.salesforcedx-einstein-gpt/changelog) for more information about the new, changed, and fixed features in recent weekly releases.

## New Agentforce Vibes Extension Developer Guide

The Agentforce Vibes developer guide now covers the full range of features including agentic development, plan mode, subagents, skills, Model Context Protocol (MCP) servers, model selection, context management, billing and entitlement setup, trust and verification, workflow patterns, and transition guidance.

## Route Agentforce Vibes AI Requests to the Model Endpoint Geographically Closest to Your Salesforce Org

You can now route Agentforce Vibes AI requests to the model endpoint geographically closest to your Salesforce org. When geo-aware routing is on, the model picker shows only models available in your org's region, and Agentforce Vibes processes requests in that region rather than routing to the United States by default. You can also turn off fallback to the US region.

## Estimate Flex Credit Consumption

A new reference topic helps you estimate Flex Credit consumption before committing to metered billing. It covers how Prompt Usage Types and multipliers work, includes real measured token data for Opus 4.8, Sonnet 4.6, and GPT-5.4 from a single-session example, and provides a monthly estimator with team-size inputs.

## Configure AI Governance Policies

Agentforce Vibes now supports AI governance policies configured in ALM Control Center Governance. When your org enables governance, Agentforce Vibes fetches the active policies and applies them as agent instructions for every session. Salesforce admins set policies, and end users can't modify or turn them off. Active policies appear read only in the **Org Policies** section of the Agentforce Vibes Toolkit, listed separately from Rules.

#### See Also

- [_Agentforce Vibes Extension Developer Guide_](https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/einstein-overview.html)
- [Agentforce Vibes Extension](https://marketplace.visualstudio.com/items?itemName=salesforce.salesforcedx-einstein-gpt)