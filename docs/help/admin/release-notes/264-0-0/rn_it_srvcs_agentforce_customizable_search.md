---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a0bd86dced578e153e2913215f2cad20125eb9f73f2255957359981211a3bab
title: Get More Relevant Suggestions from IT Service Agent Actions with Customizable Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_it_srvcs_agentforce_customizable_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_agentforce_customizable_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 388e46315a579550ff9b9719ee99d42ae754b80321ce465b28cda2b9ec0b04ea
description: Help IT service fulfillers resolve incidents and problems faster with suggestions grounded in your most relevant records. IT Service Fulfiller agent actions now use vector search to find similar incidents, problems, change requests, and knowledge articles. Customize the search retrievers that these actions use to control which records ground each suggestion.
products:
  - Cross Cloud
release: "264"
---
# Get More Relevant Suggestions from IT Service Agent Actions with Customizable Search

Help IT service fulfillers resolve incidents and problems faster with suggestions grounded in your most relevant records. IT Service Fulfiller agent actions now use vector search to find similar incidents, problems, change requests, and knowledge articles. Customize the search retrievers that these actions use to control which records ground each suggestion.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with IT Service Cloud.

**Why:** Give fulfillers better attribute suggestions, root cause summaries, and proposed resolutions based on records with similar meaning, not just matching keywords. Tailor retrievers to your org's data, for example to return only resolved incidents or open problems. If you already have an agent, it stays as it is until you switch, so you can test the new agent before you roll it out. Customizable search is available for the Check Incident Attributes, Check Problem Attributes, Create Incident Root Cause Summary, Create Problem Root Cause Summary, Propose Resolution Summary for Incident, Propose Resolution Summary for Problem, Evaluate Problem Creation Requirement, Associate Related Incidents, and Associate Related Problems agent actions.

**How:** From Setup, in the Quick Find box, enter Salesforce Go, and then select **Salesforce Go**. Open Agentforce for IT Service. If you're setting up Agentforce for IT Service for the first time, create your IT Service Fulfiller agent. New agents use customizable search actions. If you already have an IT Service Fulfiller agent, under IT Service Fulfiller, in the Upgrade Your Search Experience section, click **Try Customizable Search Actions**. Update your data kit to set up the search indexes and retrievers, and then create your new agent. Reapply your customizations, test the new agent, activate it, and then switch your users and channels to it.

The prebuilt flows work only when the data kit is in the default data space, so deploy it there before you customize anything. To customize the retrievers, clone and edit them, and then update the flows to use the new retrievers. To use a different data space, update the flows to reference the retrievers in that data space. Changing the data space setting alone isn't enough.