---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30c28b079b91cab083916ae84ce70bd5d6db26e1f435a8a1f6a1422ac8dbfdce
title: Access Salesforce Channels in the Slack Panel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_slack_panel.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_slack_panel.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 114754ac0fbec4ae155a184a4c89928cc91ea89a3b6c27b2327a2f0a746a736c
description: The new Slack panel offers a streamlined way to view and collaborate in Salesforce channels. You can open and close the panel with one click, so it takes up less room on a record page when you aren't using it.
products:
  - Cross Cloud
release: "262"
---
# Access Salesforce Channels in the Slack Panel

The new Slack panel offers a streamlined way to view and collaborate in Salesforce channels. You can open and close the panel with one click, so it takes up less room on a record page when you aren't using it.

**Where:** This change applies to Lightning Experience in Essentials, Starter, Pro Suite, Professional, Enterprise, Unlimited, and Developer editions.

**Who:** Salesforce channels are available to users with a Salesforce, Salesforce Platform Login, Lightning Platform - One App, Company Community User, or Force.com - App Subscription user license.

**How:** The Slack panel is available by default for new orgs in Enterprise and Unlimited editions.

![A Salesforce record page showing the Slack panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/slack_panel_1.png)

To configure Salesforce channels, from Setup, search for and select **Slack Channels for Records**. From there, select which objects to enable. When you’re ready, turn on **Show Slack Button on Selected Objects**.

If you already use Salesforce channels via the Slack Lightning web component, you can switch to the Slack panel. Remove the Slack component in Lightning App Builder, then enable the Slack panel.

#### See Also

- [Enjoy Slack-Powered Collaboration in New Salesforce Orgs](https://help.salesforce.com/s/articleView?id=release-notes.rn_slack_default_on.htm&release=262.0.0&type=5 "Salesforce channels bring Slack directly into Salesforce, and now they’re easier to access than ever. Salesforce channels are set up and ready to go in orgs created in Summer ’26 and later—no manual configuration required.")
- [_Salesforce Help_: Set Up Salesforce Channels in Your Org](https://help.salesforce.com/s/articleView?id=slack.slack_salesforce_channels_setup.htm&type=5&language=en_US)