---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6775702d4fa9e8d63c5fc0cba9235b10c6398034643733835c0db300bfa3bc0
title: Add Runtime Salesforce Voice Roles in Import.xml File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_flex_runtime_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_flex_runtime_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ef21f24ca8997311c89ccf19f204d126aad7ce912450741e2531bf2409d632f
description: You can add the runtime roles in the import.xml file for using various functionalities, such as add user and add queues, more seamlessly in Voice.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Add Runtime Salesforce Voice Roles in Import.xml File

You can add the runtime roles in the import.xml file for using various functionalities, such as add user and add queues, more seamlessly in Voice.

### Required Editions

This article applies to:

- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

 
| role | description |
| --- | --- |
| AmazonConnectManagementRole | Add this role if you want salesforce to perform activities such as adding or removing users in your amazon connect instance based on your actions, such as adding or removing users in the salesforce contact center. The contact center user, contact center queues, contact center groups, contact center channel, presence status mapping, and import amazon routing configuration features are supported with this role. |
| ConnectCallRole | This role is necessary to resume or suspend call recordings. |
| SCVS3Role | Salesforce uses this role to generate a presigned S3 URL for voicemail playback by non-contact center users with Universal Call Recording Access, playback by users part of a contact center, and Einstein Conversation Insights (ECI) recording credentials. When a contact center user plays a recording, Salesforce doesn't use the SCVS3Role. Instead, Amazon Connect reads the recording with its service-linked role. CloudTrail shows the Amazon Connect service-linked role for playback requests. The stack-created SCVS3Role has read access to the SCV tenant S3 bucket only. Recordings stored in a different S3 bucket can't be played by non-contact center users. |
| UpdateCredentialRole | This role is required for updating the key in aws, which is used to generate jwt tokens for scrt2-telephony authentication. |

Add these roles in the XML file to access more features within Voice and to overcome the [limitations for XML imports](https://help.salesforce.com/s/articleView?id=service.voice_limitations.htm&type=5&language=en_US).

If you don’t add these roles, you must manually create data in Amazon Connect and then map it in Salesforce. In this case, fields in the Salesforce UI that display Amazon Connect data aren’t autopopulated and need to be filled in manually. For example, to add a user, you must add the user in the Amazon Connect instance and then add the user to the contact center in Salesforce with the correct username. To add a queue, you must create the queue in the Amazon Connect instance and then add the queue to the contact center in Salesforce. To create a contact center group, create a group in Salesforce, get the group ID, and create an entry in the GroupMembership entity for user-to-group mapping. Then, you must update the user with the correct Routing Profile Assignment in the Amazon Connect instance.