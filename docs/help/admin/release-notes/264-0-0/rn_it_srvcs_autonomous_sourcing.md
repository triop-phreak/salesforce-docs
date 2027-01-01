---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de2eeb1a442dba7d4bfb7eaa5606a39e597be2e4c39242cc3d1be592f13412f9
title: Speed Fulfillment with AI Sourcing Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_it_srvcs_autonomous_sourcing.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_autonomous_sourcing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8006706ee2dd0e30333dd5b785057a351b07ae5b61b2ef08e111ab3dfa87fca2
description: An AI agent evaluates hardware requests and recommends the optimal fulfillment path based on inventory availability and logistics. The Sourcing Agent checks local inventory first, then internal transfers from other locations. Review and accept recommendations in Guided Fulfillment mode, or turn on autonomous mode so the agent creates fulfillment orders automatically.
products:
  - Cross Cloud
release: "264"
---
# Speed Fulfillment with AI Sourcing Recommendations

An AI agent evaluates hardware requests and recommends the optimal fulfillment path based on inventory availability and logistics. The Sourcing Agent checks local inventory first, then internal transfers from other locations. Review and accept recommendations in Guided Fulfillment mode, or turn on autonomous mode so the agent creates fulfillment orders automatically.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with the IT Service add-on.

**Who:** To configure autonomous sourcing, you need the Manage Inventory, Customize Application, and Manage Agents permissions.

**Why:** Manual sourcing decisions slow fulfillment when multiple inventory locations are available. When IT Fulfillers review inventory across stockrooms manually, it increases operational overhead and delays request processing. The Sourcing Agent applies a consistent sourcing logic, evaluating requests by strict priority: local inventory nearest to the requester, then internal transfers from other locations calculated by geocode proximity. In Guided Fulfillment mode, access the agent in the Agentforce panel within Salesforce, Slack, or Microsoft Teams to review recommendations and confirm shipments and transfers manually. Fulfillers can also customize the underlying autolaunch flow to enforce custom cross-border logic if needed. In autonomous mode, the agent creates fulfillment orders automatically for requests that meet configured criteria. Connection failures or reservation errors appear directly in the Proactive Assistance interface.

**How:** To turn on autonomous sourcing, turn on Hardware Asset Management, enable Generative AI, and turn on the sourcing agent preference in Setup.