---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aff16c5372ad4312637836fd8eb27d2f659d3217e08b7a1333a24e35769d4455
title: Salesforce Voice Key Concepts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_key_concepts.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_key_concepts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 952891ff25bb567582b8b089c6b93c0450bf2184752d83c996bd904f7f79a7bc
description: When you’re using Salesforce Voice with Telephony Providers (formerly Service Cloud Voice), it’s helpful to understand the terms we use to talk about telephony.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Salesforce Voice Key Concepts

When you’re using Salesforce Voice with Telephony Providers (formerly Service Cloud Voice), it’s helpful to understand the terms we use to talk about telephony.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

Bring Your Own Channel for Contact Center as a Service (CCaaS)

A Salesforce messaging channel type that allows you to bring messaging services from your CCaaS provider to a Salesforce Voice contact center.

CCaaS Provider

The provider of the back-end contact center as a service (CCaaS) system integrated with Salesforce Voice. This is your telephony provider or the Bring Your Own Channel contact center system. Your CCaaS provider manages its own separate infrastructure. By default, Salesforce Voice uses Amazon Connect as its telephony provider, and you can add more CCaaS features through the Salesforce Contact Center with Amazon Connect. Other CCaaS partners provide telephony and messaging integrations for Salesforce.

External client App (ECA)

External client apps are packageable frameworks to enable a third-party application to integrate with Salesforce using APIs and security protocols. External client apps provide single sign-on (SSO) and use SAML and OAuth protocols to authorize third-party applications. Third-party applications that are integrated with Salesforce can run on the customer success platform as well as other platforms, devices, or SaaS subscriptions.

- Managed ECA: The automatically generated managed ECA is used for single sign-on (SSO). Users need a custom permission set to use SSO to log into Voice and the associated Amazon Connect instance. Salesforce automatically adds the SSO ECA to the Salesforce Voice permission set, and assigns the permission set to all users selected as contact center admins when the center was created. If more users need access to the SSO app, you can assign user profiles and permission sets directly from the Contact Center Details page in Voice Settings.
- Local ECA: Local ECA you create is used for single sign-on (SSO) for contact centers manually created by manually integrating Voice with your Amazon Connect instance by importing the contact center definition XML file. This app securely authenticates users, allowing them to log into Voice and your associated telephony system. After creating this app, you must link its ID to your contact center's XML definition file. You also manage access by assigning the appropriate user profiles and permission sets directly within the app's policies.

Connected App

When you create a Salesforce Voice contact center with Amazon Connect, Salesforce creates two [connected apps](https://help.salesforce.com/articleView?id=connected_app_overview.htm&language=en_US) for you and assigns a connected app permission set to your contact center admins. These apps are used behind the scenes, so you don’t usually need to open or update them.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_important.png)

Important Starting in the Summer '26 release, connected apps can no longer be created. You must use External Client Apps (ECA) instead for new contact centers. Pre-existing contact centers created before this release will continue to use connected apps.

- **Single Sign-On Connected App**. The first connected app is used for single sign-on (SSO). Users need a custom permission set to use SSO to log into Voice and the associated Amazon Connect instance. The app’s name is your contact center name followed by Connected App—for example, ContactCenterWest Connected App.Salesforce automatically adds the SSO connected app to the Salesforce Voice permission set, and assigns the permission set to all users selected as contact center admins when the center was created. If more users need access to the SSO connected app, select their user profile in the app’s settings. If new contact center admins are added to the contact center in the future, they’re automatically assigned the permission set.
- **REST API OAuth Connected App**. The second connected app is used for REST API OAuth. It allows the Amazon Connect Lambda functions, which are used by the Amazon Connect contact flows, to create and update records in your org. Its name is your contact center name followed by Connected App for REST API OAuth—for example, ContactCenterWest Connected App for REST API OAuth.

If you’re using your own telephony provider with Salesforce Voice, configure your own connected apps and SSO.

Contact Center

Represents the reps and supervisors providing customer service with Salesforce Voice. If you create a Voice contact center with Amazon Connect, Salesforce creates an Amazon Connect instance and an external client app (ECA). You can have multiple contact centers, with each typically representing a geographic region—for example, one for the US and another for EMEA.

For contact centers created before the Summer '26 release, Salesforce uses connected apps for single sign-on (SSO). For these older contact centers, Salesforce automatically created a connected app for SSO, and another connected app for REST API OAuth when you set up the contact center in Voice.

IVR (Interactive Voice Response)

A telephony menu system that helps callers navigate to the right department in your contact center. If you’re using Amazon Connect as your telephony provider, customize your IVR by working with its two key ingredients: Lambda functions and contact flows.

- A **contact flow** is a sequence of steps that determine how customers interact with your contact center. Salesforce provides sample contact flows that you can use to configure inbound, outbound, and transferred call flows.
- A **Lambda function** is a small piece of code used in Amazon Connect to configure your phone system’s IVR. Salesforce provides several Lambda functions for use in your Service Cloud Voice contact flows. These functions are used by the sample contact flows, and you can also use them in custom contact flows.
    
    The Lambda functions provided by Salesforce perform these actions:
    
    - Create a voice call record in Salesforce
    - Start real-time transcription
    - Save transcripts to Salesforce
    - Sync data between a contact record (previously called contact trace record or CTR) and a VoiceCall record
    - Invoke the Salesforce REST API to perform create, read, update, and delete operations on Salesforce records such as cases, accounts, or custom objects
    
    To learn more about the Lambda functions that Salesforce provides, see [Lambda functions.](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_lambda_overview.htm)

Phone Number Porting

Connecting your existing phone number or numbers to work with your new contact center. To learn how porting works with Amazon Connect, see [Port Your Current Phone Number](https://docs.aws.amazon.com/connect/latest/adminguide/port-phone-number.html).

Phone number porting is highly regulated, and requires you to submit a porting request with your telephony provider many weeks in advance. To avoid any anxiety about the porting timeline, we recommend that you claim a new phone number for testing and production, and forward traffic to that number from your original production phone number until testing is complete. Then, port the original production phone number from your previous telephony provider to your new one.

Service Cloud Real Time

A microservice for handling real time communication events which are high volume in nature. This microservice is essential for operating both Salesforce Voice and Bring Your Own Channel messaging services.

Salesforce Core

Most users log in and interact with the Salesforce core application. All the rep experience, supervisor experience, and admin experiences are all built in Salesforce Core.

Softphone

A software-based phone that reps access from a computer. The softphone interface resembles a regular phone, with a dialpad and call buttons, but it offers extra functions like the ability to transfer callers to another rep or queue, mute your line, and place a caller on hold. Reps can use the softphone in the Omni-Channel utility’s Phone tab with Voice.

Telephony Provider

The provider of the back-end telephony service integrated with Salesforce Voice with Telephony Providers. By default, Salesforce Voice uses Amazon Connect as its telephony provider. Amazon Connect’s features include intelligent cloud telephony and cloud contact center features like IVR, call routing and storage, and real-time call transcription. As an alternative, you can choose to implement Voice with a different telephony provider or integrate your own Amazon Connect instance with Voice.