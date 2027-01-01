---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf1b6b64afe16a809dec747c7d15152819e5dfa576623e746c535462f13edbdc
title: Build High-Quality Agents with Validation Enhancements in the New Agentforce Builder (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_einstein_agentforce_builder_validation.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_agentforce_builder_validation.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5acc34093f8bd7fbeec95f64e13f54e9b022e87dbb117d7dd5808b54cd2b717
description: In the new Agentforce Builder, we’ve added validation checks to agent actions, so you can be confident that your agent has all of the tools it needs to do its jobs. Plus, we’ve made it easier to get the error messages you need to make quick fixes.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Build High-Quality Agents with Validation Enhancements in the New Agentforce Builder (Beta)

In the new Agentforce Builder, we’ve added validation checks to agent actions, so you can be confident that your agent has all of the tools it needs to do its jobs. Plus, we’ve made it easier to get the error messages you need to make quick fixes.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note The new Agentforce Builder is a beta service that is subject to the Beta Services Terms at [Agreements -](https://www.salesforce.com/company/legal/agreements/) [Salesforce.com](http://salesforce.com/) or your written Unified Pilot Agreement, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this beta service consumes usage types per the [Agentforce and Generative AI Usage and Billing documentation](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&language=en_US&type=5) and is at the Customer’s sole discretion.

**When:** This change is available starting the week of January 5, 2026.

**Why:**

- When you save a change to an action, Agentforce Builder lets you know if the underlying flow, prompt template, or other reference action is missing, or if there’s an issue with the names or data types of the action’s inputs and outputs.
- When an agent has errors, you now see information about the errors in Canvas view as well as Script view. For more detailed error information, switch to Script view. Previously, errors were only available in Script view.
- In Script view, you no longer have to go to the Agent Definition page to see detailed error information. Previously, Agent Script was broken into sections in Script view, so your agent’s complete script and any errors were only available on the Agent Definition page. Now, your agent’s script is presented in a single, continuous view. You can scroll to any block or error, and you can use the Explorer panel to jump to different blocks.