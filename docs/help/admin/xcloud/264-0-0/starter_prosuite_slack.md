---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2923ce2ebd618b1d25f67c39a4b1d5d3910c85f265be19bcf2db86f243e0411a
title: Connect Slack to Your Salesforce Suite
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/starter_prosuite_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e53fc5dd841088b96e1d1389ca2e6da609e877d5bbe247286808c407fb4257ea
description: Salesforce channels bring the collaborative power of Slack into Salesforce Suites.
products:
  - Cross Cloud
release: "264"
---
# Connect Slack to Your Salesforce Suite

Salesforce channels bring the collaborative power of Slack into Salesforce Suites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong> and <strong>Pro Suite</strong> Editions.</td></tr></tbody></table>

Connect with your teams directly within a Salesforce record, like Accounts or Opportunities, and work together in real-time to manage complex deals, solve problems, and strategize around customers. Plus, you can access conversations in Salesforce or Slack, ensuring a single source of truth and seamless communication for your team, regardless of where they work.

![Salesforce record channels for Slack](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/easy/images/starter_record_channels_slack.png)

Slack is turned on and configured for you in Starter and Pro Suite. When you create your org, a Slack workspace is automatically set up and connected to it. The Slack component is directly embedded in the Accounts, Opportunities, Leads, and Cases record pages. When your team accesses one of the record pages, a Slack account is automatically created for them if they don't have one.

- To configure Salesforce channels for additional objects, such as Quotes or custom objects, see [Set Up Salesforce Channels in Your Org](https://help.salesforce.com/s/articleView?id=slack.slack_salesforce_channels_setup.htm&type=5&language=en_US).
- To completely remove your Slack integration with Salesforce:
    - Remove the Slack component from the Salesforce record page. See ‘Disconnect Salesforce and Slack’ in [Manage Your Salesforce Connection](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#manage-your-connection)
    - Remove the channel configuration row on the Slack channels for records page. See ‘Remove Salesforce Channels from an Object’ in [Set Up Salesforce Channels in Your Org](https://help.salesforce.com/s/articleView?id=slack.slack_salesforce_channels_setup.htm&type=5&language=en_US).
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/images/icon_note.png)
        
        Note If you only remove the Slack component from the record page using Lightning App Builder, the channel is still available in Slack. If you only remove the channel configuration on the Slack Channels for Records page, the Slack component displays on the record page but with an error.
- If you're already using Slack, you can connect your Salesforce org to an existing Slack workspace instead. Disconnect from the delivered workspace and connect to your workspace. See [Manage Your Salesforce Connection](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#manage-your-connection).

#### See Also

- [Set Up and Manage Salesforce Channels in Slack](https://salesforce.enterprise.slack.com/docs/T0257US1S/F08QXGXQK62)
- [Salesforce Channels for Records](https://help.salesforce.com/s/articleView?id=slack.slack_salesforce_channels.htm&language=en_US)
- [Salesforce Channels Trailhead](https://trailhead.salesforce.com/content/learn/modules/salesforce-channels)