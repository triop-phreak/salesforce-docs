---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bb982450a0ed7625e08d952efcd29f48006bb1e982c7ef7f79e11efa3a74267
title: Set Up an Email Unified Messaging Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5fa11ac4548828f135d90e0525622837979c92aec57f3bec0c302d93ebad978
description: Configure these settings to send email messages with Unified Messaging.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up an Email Unified Messaging Channel

Configure these settings to send email messages with Unified Messaging.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions for Service Cloud AND Enterprise and Unlimited Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

- **[Authenticate and Configure Domains in Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_authenticate_and_configure_domains_in_unified_messaging.htm&release=264.0.0&type=5)**  
    To send authenticated emails, you must set up and verify your sending domains in Unified Messaging. Authenticating your sending domains helps Internet Service Providers (ISPs) and enterprise mail servers recognize emails sent through Salesforce originate from your organization, not Salesforce itself. This authentication builds trust with Email Service Providers (ESPs), improves email deliverability, and strengthens your sender reputation.
- **[Authenticate a From Address for Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_from_address.htm&release=264.0.0&type=5)**  
    Add an authenticated From address using an authenticated domain when sending messages from a Unified Messaging email channel. This address appears in the From section of all emails sent from this channel.
- **[Configure Reply Mail Management for a Unified Messaging Domain](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_rmm.htm&release=264.0.0&type=5)**  
    Automatically reply to incoming email messages, delete unwanted responses, and forward messages to a specific inbox to review later.
- **[Configure Domains for Dynamic Reply and CC Addresses in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_authorized_email_domains.htm&release=264.0.0&type=5)**  
    To use a dynamic reply-to or CC address in your marketing emails, add and verify an authorized email domain. After you create and verify a domain, you can use any email address on that domain as a dynamic reply-to or CC address.
- **[Implement Conversational Email](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_conversation.htm&release=264.0.0&type=5)**  
    Conversational Email enables two-way engagement in Marketing Cloud Next. You can configure outbound messages to accept replies. The system evaluates replies to determine intent and triggers automated actions or routes conversations to AI agents or human reps within the same email thread.
- **[Set Up Email Carbon Copy in Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_cc.htm&release=264.0.0&type=5)**  
    Set up email carbon copy (CC) for your marketers to send copies of emails to external and internal recipients. Both the primary recipients and the CC recipients can see who's copied on the message. Each email sent to a CC recipient consumes a Salesforce Message Credit, in addition to credits for the primary recipient.
- **[Set Up Compliance BCC in Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_compliance_bcc.htm&release=264.0.0&type=5)**  
    Send a blind carbon copy (BCC) of every outgoing email to a designated address and control whether individual flows can override the setting. Each email sent to a carbon copy (CC) and BCC recipient consumes a Salesforce Message Credit.
- **[Set Up Email Archiving in Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_set_up_archiving.htm&release=264.0.0&type=5)**  
    Save copies of all sent emails for regulatory, legal, and auditing compliance. Use Salesforce archiving for up to 100,000 emails a day. For higher volumes, use Data 360 archiving.
- **[Set Up Email Relay in Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_set_up_email_relay.htm&release=264.0.0&type=5)**  
    Route the email that the system sends through your company's own Simple Mail Transfer Protocol (SMTP) server instead of sending it directly from Salesforce.
- **[Turn On Einstein Metrics Guard for Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_einstein_metrics_guard.htm&release=264.0.0&type=5)**  
    Einstein Metrics Guard identifies and filters clicks and opens that likely come from bots, security scanners, or automatic opens. This process helps you better understand actual recipient engagement.
- **[Email Engagement Data in Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_engagement.htm&release=264.0.0&type=5)**  
    Unified Messaging captures email engagement data in two data model objects (DMOs) in Data 360. Every send or interaction with your email messaging activities generates this information. You can use these fields to segment audiences or populate reports on your messaging activities.
- **[Email Send Validations in Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_send_validations.htm&release=264.0.0&type=5)**  
    Unified Messaging automatically performs several validation checks during the email send process. These checks help protect sender reputation, ensure compliance, and reduce the likelihood of sends with rendering errors.
- **[Managed Dedicated IP Addresses](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_managed_dedicated_ip_addresses.htm&release=264.0.0&type=5)**  
    Managed dedicated IP addresses help reduce the time required to start sending email. Whether sending your first message or scaling to larger audiences, they provide easier access to sending infrastructure that aligns with your business needs as they grow.