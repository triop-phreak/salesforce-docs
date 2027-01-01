---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a7d501fe323e50b8f5b8e69fb56fade75d32bb7e433078f607233b894b12918
title: Ensure Recipients Don’t Get Duplicate Messages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_flow_marketing_cloud_contact_point_selection.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_marketing_cloud_contact_point_selection.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 614b2f527e8707d70eb9bd4c46136db0e770fd06d9bef05746faccfe71261b92
description: Use contact point selection rules to send messages to the right individual record and a single messaging contact point. This update improves message precision. The update also enables flows to retrieve contact points from source systems, so that a contact point can be selected even if identity resolution or the data graph has not been refreshed.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Ensure Recipients Don’t Get Duplicate Messages

Use contact point selection rules to send messages to the right individual record and a single messaging contact point. This update improves message precision. The update also enables flows to retrieve contact points from source systems, so that a contact point can be selected even if identity resolution or the data graph has not been refreshed.

**Where:** This change applies to Lightning Experience in Marketing Cloud Growth and Marketing Cloud Advanced editions, and requires Data 360.

**How:** For contact point selection rules, first configure rules with Data 360 activation templates. With your rules defined, open your flow and click **Select Segment** on the Start element to open the configuration panel. On the configuration panel, under Contact Point Configuration, select your activation template. Then, select the contact point you want to prioritize when selecting the individual record.

![Segment-triggered flow contact point selection](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/automate/rn_automate_flow_builder_contact_point_d360.png)

For engagement signals, when configuring your automation event triggered flow, specify where contact points come from. Contact points can come from the event data if they're included in the engagement data. Or contact points can come from source systems if they need to be retrieved. Flow automatically retrieves contact points using the method you select, ensuring messaging actions can execute successfully even for newly created individuals or when data is processing.

#### See Also

- [_Salesforce Help_: Contact Points](https://help.salesforce.com/s/articleView?id=data.c360_a_contact_points.htm&type=5&language=en_US)
- [_Salesforce Help_: Engagement Signals](https://help.salesforce.com/s/articleView?id=mktg.persnl_engagement_signals.htm&type=5&language=en_US)