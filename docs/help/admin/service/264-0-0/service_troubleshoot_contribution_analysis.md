---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efcd2b369630b655a31539364bfd13cf0ac322f676a8ae724ab2c1d4f809159d
title: Troubleshoot Contribution Analysis
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_troubleshoot_contribution_analysis.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_troubleshoot_contribution_analysis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a80c0a8bb20a0ac9a36ada65e10e0f8d7f76a22ae64a259fc5c41fe463826417
description: Review common issues and resolutions to resolve problems with Swarm Member Contribution Analysis, such as missing tier suggestions, hidden fields, or configuration requirements.
products:
  - Service Cloud
release: "264"
---
# Troubleshoot Contribution Analysis

Review common issues and resolutions to resolve problems with Swarm Member Contribution Analysis, such as missing tier suggestions, hidden fields, or configuration requirements.

 
| Issue | Resolution |
| --- | --- |
| A swarm closed, but no members get a suggested tier. | Check that Einstein is on and the org has the generative AI licenses. Check that the swarm is an Agentic Swarm, not one created with the earlier version of swarming. Check that the swarm has a Slack conversation with human messages. Check that the contribution tier picklist has active values. Check that a Default Workflow User is set in Process Automation Settings. |
| Some swarm members didn't get a suggested tier. | Check that each member has a Salesforce-Slack user mapping and a Swarm Member record on the swarm. Members without a mapping are skipped. See [Map Salesforce and Slack Users for Contribution Tracking](https://help.salesforce.com/s/articleView?id=service.service_map_salesforce_and_slack_users_for_contribution_tracking.htm&release=264.0.0&type=5 "To ensure all swarm members are included in Contribution Analysis, map each Salesforce user to their corresponding Slack account. Contribution Analysis matches participants across platforms using this mapping. Any participant without a mapping is automatically skipped during analysis, even if a Swarm Member record exists."). |
| Tiers were generated, but I can't see them. | Ask your Salesforce admin to grant you Read access on the AI-Selected Tier and AI Rationale fields and verify that the contribution fields were added to the Swarm Member page layout. |
| I can't save a confirmed tier. | Enter a confirmation note. A confirmation note is required whenever the confirmed tier differs from the AI-selected tier. |
| The suggested tiers don't match our renamed tiers. | Update the Analyze Swarm Contribution prompt template so the instructions describe your tiers. See [Customize Contribution Tiers and How They Are Applied](https://help.salesforce.com/s/articleView?id=service.service_customize_contribution_tiers_and_how_they_are_applied.htm&release=264.0.0&type=5 "Rename, add, or remove contribution tiers to match how your team recognizes contributions. Then update the Analyze Swarm Contribution prompt template so the AI instructions apply your tiers correctly to contributors."). |
| The Get Swarm member Contribution Analysis setting isn't available in the Swarming setup page. | To see this option, turn on Agentic Swarming in Slack and Einstein. |