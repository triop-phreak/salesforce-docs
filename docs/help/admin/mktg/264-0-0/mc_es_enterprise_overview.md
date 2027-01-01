---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d797c96b7d51407f762aef6a63a3365fa2838a6ad2804ef6c0e15ac56cfde1f
title: Enterprise 1.0 Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_enterprise_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_enterprise_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5b9d8a4b83466bfa0efb36d750d2da7f84fa7fc66c6dcc439d97d6c5c372237
description: Use the Email Studio Enterprise 1.0 tool, also known as Channel Management, to manage your users across the enterprise. Enterprise 1.0 is built on the concepts of nodes and channel members.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Enterprise 1.0 Overview

Use the Email Studio Enterprise 1.0 tool, also known as Channel Management, to manage your users across the enterprise. Enterprise 1.0 is built on the concepts of nodes and channel members.

## Nodes

First, design your organizational chart, which consists of nodes. Nodes are folders that help you maintain structure in your account and organize your channel members. Nodes don’t affect user security or any other aspect of the application.

For example, an organizational structure based on U.S. geography has West, Midwest, South, and East nodes.

For complex organizational structures, create subnodes. Create as many levels of subnodes as you want.

## Channel Members

After you create the nodes in your organizational chart, add your channel members to the nodes. For example, each West Coast sales office is a channel member in the West node.

The types of channel members include:Ensure that all users are configured appropriately using the administrative area of the application. You can also manage the users of channel member accounts.

- On Your Behalf, or Dynamic One-to-One, channel members: An On Your Behalf channel member doesn’t send emails. As the Enterprise admin, you send emails on the member's behalf. You create the content, personalize elements to reflect the channel member, and then send the emails on behalf of the member. The From line and the Reply email address on the emails the member’s, not your administrator’s, account.
    
    The On Your Behalf model was designed for use with sales staffs. Create a login for each On Your Behalf account so the salesperson can access subscriber lists and email tracking information, if you give the salesperson access to these areas of the application.
- Lock & Publish channel members: A Lock & Publish channel member has as much control over emails as you allow. You can publish emails to your Lock & Publish channel members and lock down some or all published email content. Or, you can allow the channel member to customize the content. Choose whether the users of the Lock & Publish account can create their own emails or are limited to emails published from your administrator account.
    
    The Lock & Publish model was designed for enterprises with multiple business units, many of which have their own dedicated marketing teams.

- **[Publish Emails to Lock and Publish Channel Members](https://help.salesforce.com/s/articleView?id=mktg.mc_es_publish_emails_lock_and_publish_channel_members.htm&release=264.0.0&type=5)**  
    You can publish emails for use by lock and publish accounts in an Email Studio Enterprise account.
- **[Personalization Strings](https://help.salesforce.com/s/articleView?id=mktg.mc_es_enterprise_personalization_strings.htm&release=264.0.0&type=5)**  
    In Marketing Cloud Engagement with Enterprise, use personalization strings to insert the member ID, display name, account name, and email address of the member account from which you send the email.
- **[Personalize Email Sender for Parent Account](https://help.salesforce.com/s/articleView?id=mktg.mc_es_personalize_email_sender_for_parent_account.htm&release=264.0.0&type=5)**  
    Personalize your Email Studio emails to be sent from the lead and contact owner, or the lead and account owner.
- **[Create and Manage Nodes](https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_manage_nodes.htm&release=264.0.0&type=5)**  
    Enterprise channel members are grouped into nodes, or organizational units, in your organizational chart.
- **[Add a Channel Member](https://help.salesforce.com/s/articleView?id=mktg.mc_es_add_channel_member.htm&release=264.0.0&type=5)**  
    Add a Marketing Cloud Engagement channel member and create login information under Email Studio Admin.
- **[Set User Properties for On Your Behalf Logon](https://help.salesforce.com/s/articleView?id=mktg.mc_es_set_user_properties_for_on_your_behalf_logon.htm&release=264.0.0&type=5)**  
    Set user properties when you add or edit an On Your Behalf channel member account in Marketing Cloud Engagement.
- **[Edit Channel Member’s Information](https://help.salesforce.com/s/articleView?id=mktg.mc_es_edit_channel_member_information.htm&release=264.0.0&type=5)**  
    You can edit general information about a channel member or the channel member’s login information in Marketing Cloud Engagement.
- **[Disable a Channel Member Account](https://help.salesforce.com/s/articleView?id=mktg.mc_es_disable_channel_member_account.htm&release=264.0.0&type=5)**  
    Disabled accounts are no longer usable but remain visible in your Marketing Cloud Engagement account.
- **[Log in to a Channel Member Account](https://help.salesforce.com/s/articleView?id=mktg.mc_es_log_in_to_channel_member_account.htm&release=264.0.0&type=5)**  
    You can offer support and troubleshoot issues by logging in to a channel member account. You use the same access rights as that user.
- **[Add a User (Administrator Account)](https://help.salesforce.com/s/articleView?id=mktg.mc_es_add_user_admin_account.htm&release=264.0.0&type=5)**  
    Add a Marketing Cloud Engagement user under Email Studio Admin.
- **[Edit or Disable a User Security Record](https://help.salesforce.com/s/articleView?id=mktg.mc_es_edit_disable_user_security_record.htm&release=264.0.0&type=5)**  
    Change a user’s access rights or information by editing the Marketing Cloud Engagement user’s security record. For example, you can disable a user record so that the user can’t log in. The user’s security record remains in your account so that it can be re-enabled. You can’t delete users.
- **[Reset User Password](https://help.salesforce.com/s/articleView?id=mktg.mc_es_reset_user_password.htm&release=264.0.0&type=5)**  
    To reset a password for Marketing Cloud Engagement, an admin can reset it with the user's previous password.