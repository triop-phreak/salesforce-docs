---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02c817df1dea7bc557a3f445f0610f6cef3048940d2ccb5436690d99a97350b4
title: Swarm in Slack from Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_service_swarm_in_slack_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_service_swarm_in_slack_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90698052af5f37333c5d3fae88315b320675d8430f20049d84a3cae55ed727bc
description: Collaboration with Swarming starts when an agent sends a swarm request to get help to resolve an issue. You can create a swarm in a new channel that is created for this issue, or in an existing channel.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Swarm in Slack from Lightning Experience

Collaboration with Swarming starts when an agent sends a swarm request to get help to resolve an issue. You can create a swarm in a new channel that is created for this issue, or in an existing channel.

To create a swarm in a Salesforce channel, enable the Slack Record Channels Org permission.

1. Select the **Begin Swarming** flow action. It may be a quick action, dynamic action, or in the Actions and Recommendations panel.
2. Select a workspace. The default shown in the selector is the one that’s been configured for the app.
3. Choose how you’d like to swarm.
    
    ![Begin swarming modal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/lex_begin_swarming.png)
    
    ![Begin swarming modal, second screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/begin_swarming_channel_choice.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_note.png)
    
    Note If there is a Salesforce channel associated with the record you're attempting to swarm on, you won't see Salesforce channels as an option.

#### See Also

- [_Salesforce Help:_ Set Up Salesforce Channels in Your Org](https://help.salesforce.com/s/articleView?id=slack.slack_salesforce_channels_setup.htm&language=en_US)
- [_Salesforce Help:_ Set Up the Swarm Conversations Component](https://help.salesforce.com/s/articleView?id=slack.service_swarm_slack_set_up_slack_conversations.htm&release=264.0.0&type=5 "To see Slack conversations linked to a swarm from a record in Lightning Experience, add the Swarm Conversations component to your record page layouts.")

## Swarm in a New Channel

Start a swarm in a new Slack or Salesforce channel, dedicated to this issue.

1. Enter the details for the new swarm channel, and then click **Next**.
    
    ![Second begin swarming modal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/lex_begin_2.png)
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_important.png)
    
    Important
    
    Slack swarm channels default to public channels, and you can make them private to restrict view access to a limited audience.
    
    The privacy level of Salesforce swarm channels is determined by how your Salesforce channels are configured in Slack.
    
    For Slack channels, the name of the new channel defaults to swarm-case-\[Case #\] to keep a consistent pattern in Slack. You can change the channel name, but naming changes affects the consistency of swarm channel names. The swarm owner defaults to the agent running the flow, but you can change the owner.
    
    For Salesforce channels, the name of the new channel defaults to the record name, and you cannot change the channel name.
2. Enter a description of the issue, such as, **I need help with a Java and Perl issue**, and then click **Next**.
    
    ![Third begin swarming modal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/lex_begin_3.png)
3. Choose how you’d like to add members to the swarm. To add specific team members, select the corresponding option, and then enter their name.
    
    ![Add skills for begin swarming modal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/swarm_begin_swarm_modal.png)
    
    Expert Finder uses skills-based routing to find the person with the right skills and availability and capacity to get the job done.
4. Select **Add another swarm member**, and then enter details for each person you want to add to the swarm. Then click **Next** to create your swarm channel.

#### See Also

- [_Slack Help Center:_ Create and manage Salesforce channel configurations](https://slack.com/help/articles/32665140498195-Create-and-manage-Salesforce-channel-configurations)

## Swarm in an Existing Channel

Reuse an existing Slack or Salesforce channel to swarm in.

1. Use the provided fields to find the channel you want to swarm in, and then click **Next**.
    
    ![Begin swarming modal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/swarm_begin_existing_channel.png)
    
    You can search for all public channels or any private channel where you’re a member. If you don’t see a channel that you want to swarm in, go to Slack and make sure you join the channel first.
2. Add more users to the existing channel. All users in the channel can see all of its posts, regardless of when the post was submitted.
3. Click the collaboration link in the Swarm related list record to start collaborating with other agents in your new swarm channel.

As you search for Slack channel names, keep in mind these considerations:

- You can enter up to 80 characters in the search box.
- Click inside the box to enter your search terms. If you delete a character or term, click the search box to see the updated list of channels.
- You can see up to 1,000 channels at a time.