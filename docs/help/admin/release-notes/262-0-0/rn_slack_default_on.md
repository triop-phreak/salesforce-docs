---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bba521feb82bdff0e121304f8b174d8e2a430533ba00d4f8a32584be36d6dfb9
title: Enjoy Slack-Powered Collaboration in New Salesforce Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_slack_default_on.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_slack_default_on.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05e5f93a68d4eca3effa3a63e3dc81f90ee68762ee8ba874ec58cb65c8bdb39e
description: Salesforce channels bring Slack directly into Salesforce, and now they’re easier to access than ever. Salesforce channels are set up and ready to go in orgs created in Summer ’26 and later—no manual configuration required.
products:
  - Cross Cloud
release: "262"
---
# Enjoy Slack-Powered Collaboration in New Salesforce Orgs

Salesforce channels bring Slack directly into Salesforce, and now they’re easier to access than ever. Salesforce channels are set up and ready to go in orgs created in Summer ’26 and later—no manual configuration required.

**Where:** This change applies to Lightning Experience in new orgs in Enterprise and Unlimited editions.

**Who:** Salesforce channels are available to users with a Salesforce, Salesforce Platform Login, Lightning Platform - One App, Company Community User, or Force.com - App Subscription user license.

**How:** When an org is created, a Slack workspace is also created and configured to use with Salesforce. Salesforce channels are automatically configured for these objects.

- Account
- Opportunity
- Case
- Lead
- Contact
- Order
- Contract
- Asset
- Quote\*
- Campaign\*

\*Only if the object is included in your edition.

To turn on Salesforce channels for additional objects, in Setup, search for and select **Slack Channels for Records**. Click **Add objects** and follow the prompts.

#### See Also

- [Access Salesforce Channels in the Slack Panel](https://help.salesforce.com/s/articleView?id=release-notes.rn_slack_panel.htm&release=262.0.0&type=5 "The new Slack panel offers a streamlined way to view and collaborate in Salesforce channels. You can open and close the panel with one click, so it takes up less room on a record page when you aren't using it.")
- [Chatter Is Turned Off by Default in New Orgs](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_chatter_default_off.htm&release=262.0.0&type=5 "In Salesforce orgs that are created in Summer ’26 and later, Chatter is turned off by default. If you have features that require access to Chatter functionality or APIs, enable Chatter in Setup. For example, turn on Chatter to use Case Feed, include Chatter in an Experience Cloud site, or use Chatter in orgs where Slack is unsupported. This change doesn’t affect orgs created before Summer ’26.")
- [_Salesforce Help_: Set Up Salesforce Channels in Your Org](https://help.salesforce.com/s/articleView?id=slack.slack_salesforce_channels_setup.htm&type=5&language=en_US)
- [_Slack Help Center_: Set up and manage Salesforce channels in Slack](https://slack.com/help/articles/32665140498195-Set-up-and-manage-Salesforce-channels-in-Slack)