---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce77b81b116d24331cd8300e3f6bc072f9b569ac0fcf21f7250969cb987677ea
title: Interaction Summaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_interaction_summaries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_interaction_summaries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74aae25334341d531b738d54656c2e2b603c08c7f3b8e8652711ad1e18e06a92
description: Capture and share interaction summaries. With Interaction Summaries, capture and manage detailed notes from meetings and conversations with customers or constituents. Share summaries with relevant stakeholders while maintaining compliance, and review past interactions to prepare for future engagements.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Interaction Summaries

Capture and share interaction summaries. With Interaction Summaries, capture and manage detailed notes from meetings and conversations with customers or constituents. Share summaries with relevant stakeholders while maintaining compliance, and review past interactions to prepare for future engagements.

## Use case

Consider a financial institution whose advisors meet clients regularly for portfolio reviews and planning conversations. With Interaction Summaries, an advisor captures the decisions, follow-ups, and attendees from each meeting on the client's record and shares it with the relevant stakeholders, so everyone stays aligned.

Impact

To capture the full context of client interactions, keep stakeholders aligned, and follow through on the commitments made during meetings.

## Explore and Learn

- Centralize Interaction Details: Keep notes, attendees, action items, and supporting files together in a structured record of each client or partner interaction.
- Capture Rich-Text Notes: A large note-taking canvas with rich text formatting to document discussions and outcomes clearly.
- Categorize and Find Notes: Apply interest tags to make previous interactions easy to search and filter.
- Control Access to Notes: Use Salesforce sharing settings and Compliant Data Sharing to ensure that sensitive information is available only to appropriate users.

- **[Interaction Summaries Editions and Permissions](https://help.salesforce.com/s/articleView?id=ind.fsc_interaction_summaries_editions_permissions.htm&release=264.0.0&type=5)**  
    Review the supported editions and permissions for Interaction Summaries. Then learn about how your product handles permissions and how to assign them.
- **[Enable and Configure Interaction Summaries](https://help.salesforce.com/s/articleView?id=ind.fsc_enable_config_interaction_summaries.htm&release=264.0.0&type=5)**  
    To enable the Interaction Summaries feature in your Salesforce org, enable the Interaction Summary setting. Add the Interaction Summaries Lightning component to the home or account page. On the account page, the Interaction Summaries component shows all interaction summaries for that account. On the Home page, it shows interaction summaries for all accounts that the user has access to. Next, add the Interaction Attendees Lightning component to the interaction summary or interaction page.
- **[Configure Sharing Settings for Interaction and Interaction Summaries](https://help.salesforce.com/s/articleView?id=ind.fsc_share_interaction_summary.htm&release=264.0.0&type=5)**  
    Give your users access to interaction and interaction summaries using existing Salesforce data sharing features such as organization-wide defaults, role hierarchy, and sharing rules. Like all other standard objects, by default, the Grant Access Using Hierarchies option is enabled for the Interaction and Interaction Summary objects. And you can’t disable this option from the Organization-Wide Defaults list on the Sharing Settings page. As a result, the users in a role hierarchy have access to interaction and interaction summaries for all users that are below them in the role hierarchy. To prevent users from gaining automatic access to interaction and interaction summaries owned by or shared with their subordinates in the hierarchy, disable the Role-Hierarchy-Based Sharing for Interaction Summaries setting. This action disables the Grant Access Using Hierarchies option for the Interaction and Interaction Summary objects. To configure advanced, compliant data sharing rules for interaction and interaction summaries, enable compliant data sharing for the Interaction and Interaction Summary objects respectively.
- **[Work with Interaction Summaries](https://help.salesforce.com/s/articleView?id=ind.fsc_work_with_interaction_summaries.htm&release=264.0.0&type=5)**  
    When creating an interaction summary, users can take detailed meeting notes, specify the confidentiality level of the notes, and add action items or next steps. They can share notes that contain confidential information only with relevant stakeholders to maintain compliance. Before their next meeting, they can quickly search or filter interaction summaries to find and review past interaction summaries and be better prepared for the meeting. They can also take advantage of the support for Interaction Summaries component on mobile devices to create, update, or search interaction summaries on the go.