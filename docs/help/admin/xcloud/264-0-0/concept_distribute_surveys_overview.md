---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0768cc71ae8f5dc1223207783cf1e7de69ed520bfcd350afa13a97f12ff8c48c
title: Distribute Surveys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/concept_distribute_surveys_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.concept_distribute_surveys_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a9936bd39e35ccb1c0cf29781c43148af14028f061835579bbd81b7146ed4dd
description: Generate different types of survey invitations and distribute them in a way that best suits your participants' needs. You can generate individual invitations, send invitations by email, or automate the distribution process.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Distribute Surveys

Generate different types of survey invitations and distribute them in a way that best suits your participants' needs. You can generate individual invitations, send invitations by email, or automate the distribution process.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

To send a survey to Experience Cloud site members, you must belong to that site.

To enable participants to take the survey without logging in, ensure that:

- Experience Cloud is enabled in your org.
- Public access is enabled for the site.
- On the Survey Settings page, the site is selected as the default for generating public survey invitations.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)

Note To send survey emails, verify the sender email domain. If you don't verify the domain, the emails aren't sent.

- **[Send Survey Invitation Links](https://help.salesforce.com/s/articleView?id=xcloud.task_send_generate_link.htm&release=264.0.0&type=5)**  
    Generate a survey invitation link, configure the invitation settings to control your survey's security, and send the invitation to participants.
- **[Send Survey Invitations by Email](https://help.salesforce.com/s/articleView?id=xcloud.concept_send_email.htm&release=264.0.0&type=5)**  
    Email survey invitations to individual participants using their email address, or to a group of participants using a list. Use invitation templates that include the survey question or a link to the survey, customize the templates, or compose your own email invitation.
- **[Send Survey Invitations by Email From Record Pages](https://help.salesforce.com/s/articleView?id=xcloud.concept_send_surveys_from_record_pages.htm&release=264.0.0&type=5)**  
    Use the Send Survey action to easily send a quick pulse or relationship survey to gauge customer or employee satisfaction. With the action, users can send survey email invitations from any object’s record pages and don’t have to go to Survey Builder to send surveys.
- **[Send Survey Invitations Using Process Builder](https://help.salesforce.com/s/articleView?id=xcloud.concept_send_invitation_process_builder.htm&release=264.0.0&type=5)**  
    Use the Send Survey Invitation action type in Process Builder to email survey invitations to leads, contacts, and users in your org.
- **[Send Survey Invitations Using Flows](https://help.salesforce.com/s/articleView?id=xcloud.send_survey_invitations_using_flows.htm&release=264.0.0&type=5)**  
    Use Flow Builder to automatically email survey invitations to leads, contacts, and users in your org based on a condition, such as when a customer support case closes. While flows send survey email invitations by default using the standard Salesforce email service, which has daily sending limits, you can also send them directly through Marketing Cloud. This is an ideal use case when you need to send a high volume of survey email invitations, as it allows you to reach a wider range of audience and exceed the 5,000 daily email limit.
- **[Send Surveys to Digital Engagement Channels by Using a Flow Action](https://help.salesforce.com/s/articleView?id=xcloud.task_send_survey_messaging_notification_flow_action.htm&release=264.0.0&type=5)**  
    Send survey invitations to a customer’s preferred digital engagement channel, such as SMS, WhatsApp, or Facebook, by using the Messaging Notification Flow action.
- **[Generate Survey Invitations for Contacts, Person Accounts, and Leads](https://help.salesforce.com/s/articleView?id=xcloud.task_generate_survey_invitation.htm&release=264.0.0&type=5)**  
    Create survey invitations for contacts, person accounts, and leads from their records.
- **[Share a QR Code that Contains a Survey Invitation Link](https://help.salesforce.com/s/articleView?id=xcloud.task_qr_code.htm&release=264.0.0&type=5)**  
    Download a QR code that contains a survey and share it with participants in printed marketing materials or for easy access from mobile devices.
- **[Gather Feedback at the End of a Messaging Session](https://help.salesforce.com/s/articleView?id=xcloud.task_distribute_surveys_using_digital_engagement_channels.htm&release=264.0.0&type=5)**  
    Share survey invitations with a wider audience on WhatsApp and Facebook Messenger, and allow participants to respond on the go by sharing invitation links in an SMS. This feature is available only in standard Messaging channels.
- **[Use Rules to Target Survey Participants](https://help.salesforce.com/s/articleView?id=xcloud.task_target_specific_participants_using_rules.htm&release=264.0.0&type=5)**  
    Survey Invitation Rules allow you to send rule-based surveys when a record is created or updated for a Survey Subject supported object. Add a customer engagement context to the rule to collect information about the groups that are targeted.
- **[Embed a Survey on a Webpage or in a Chat Window](https://help.salesforce.com/s/articleView?id=xcloud.concept_embed_surveys.htm&release=264.0.0&type=5)**  
    Make your survey available to site visitors and through support channels by embedding them on a webpage or in a chat window.
- **[Considerations for Sending Email Invitations to Gather Feedback on Support Cases](https://help.salesforce.com/s/articleView?id=xcloud.concept_use_survey_service_cloud.htm&release=264.0.0&type=5)**  
    Review these considerations and follow these best practices when you send survey invitation emails to customers to get feedback on their support experience.
- **[Send Surveys During a Marketing Campaign](https://help.salesforce.com/s/articleView?id=xcloud.task_use_survey_marketing_cloud.htm&release=264.0.0&type=5)**  
    Use the Survey Invitation object in Journey Builder to send survey invitations as part of a marketing campaign.
- **[Set an Expiration Date for Your Survey Invitation](https://help.salesforce.com/s/articleView?id=xcloud.concept_surveys_expiration.htm&release=264.0.0&type=5)**  
    Add, change, or remove an expiration date for an invitation at any point during its lifecycle.
- **[Discover Ways to Help Improve Survey Response Rates](https://help.salesforce.com/s/articleView?id=xcloud.concept_response_best_practice.htm&release=264.0.0&type=5)**  
    Personalize surveys for each participant, show only relevant pages and questions, speed participants through your survey, and increase your survey's visual appeal.
- **[Use APIs to Get Responses from Unauthenticated Guest Users](https://help.salesforce.com/s/articleView?id=xcloud.task_scrt2_api.htm&release=264.0.0&type=5)**  
    Use the SFM unAuth Response APIs to share basic survey invitations so that recipients outside your org can respond to the surveys without using their authentication credentials.