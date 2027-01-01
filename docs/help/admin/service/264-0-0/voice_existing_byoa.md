---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e230b0f7d28431fa304fa01167bd7516cf2d43a0d61583ae8a483fe107bc8bac
title: Use an Existing Amazon Connect Instance Integrated by You
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_existing_byoa.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_existing_byoa.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62b380019cadcea540e006add3b560780e8cd3e97ff0470e7bfcaecae573785b
description: You can manually integrate Voice with an existing Amazon Connect instance by importing the contact center definition XML file. Choose this option if you don’t want Salesforce to assume your AWS IAM role.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Use an Existing Amazon Connect Instance Integrated by You

You can manually integrate Voice with an existing Amazon Connect instance by importing the contact center definition XML file. Choose this option if you don’t want Salesforce to assume your AWS IAM role.

### Required Editions

This article applies to:

- Salesforce Voice with Partner Telephony from Amazon Connect (Voice manually integrated with your Amazon Connect instance by importing the contact center definition XML file)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_important.png)

Important Starting from Summer ’ 25, the Get Started with Salesforce Voice with Partner Telephony from Amazon Connect PDF guide is no longer valid for creating contact centers.

- **[Create AWS Resources and cloudformation Template](https://help.salesforce.com/s/articleView?id=service.voice_create_AWS_resource.htm&release=264.0.0&type=5)**  
    If you want to use the sample cloudformation template, you must also create the prerequisite AWS resources. You can execute the cloudformation template in any AWS region, but you must make sure that the Amazon Connect instance and ContactCenterStack are also in the same region. Before importing the contact center definition XML file to create a contact center, you must create the AWS resources in your AWS account.
- **[Create a Contact Center](https://help.salesforce.com/s/articleView?id=service.voice_create_cc_flex_provisioning.htm&release=264.0.0&type=5)**  
    Before creating a contact center in Salesforce org, you must create AWS artifacts and external client app.
- **[Configure Omni-Channel for Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.voice_pt_setup_omni.htm&release=264.0.0&type=5)**  
    Follow these steps to configure Omni-Channel so reps can use it to accept and make calls. Create a contact center agent permission set, and then create a presence status and assign it to users. Add the Omni-Channel utility to the Lightning Service Console so reps can use the Omni-Channel softphone. Optionally, configure the After Conversation Work setting and add the After Conversation Component component to the Voice Call record page.
- **[Assign Contact Center Permission Sets for Partner Telephony](https://help.salesforce.com/s/articleView?id=service.voice_pt_setup_assign_permissions.htm&release=264.0.0&type=5)**  
    Use permission sets to control access to your Voice contact center. Give at least one user, such as yourself, the Salesforce Voice Contact Center Admin (Partner Telephony) permission set so they can set up the contact center. Give reps and supervisors the Salesforce Voice Contact Center Rep (Partner Telephony) permission set so they can make and receive voice calls and listen to call recordings.
- **[Create Contact Center Connectivity from Lambda Function](https://help.salesforce.com/s/articleView?id=service.voice_flex_cc_lambda.htm&release=264.0.0&type=5)**  
    If you have added the UpdateCredentialRole attribute in the contact center definition file, use the Update Key option in the Contact Center details page to update the JWT key. If you haven't added the UpdateCredentialRole attribute in the contact center definition file, you must generate a self-signed sertificate with OpenSSL and update the contact center definition file based on the value.
- **[Set Up Third Party Identity Provider](https://help.salesforce.com/s/articleView?id=service.voice_flex_third_party.htm&release=264.0.0&type=5)**  
    You can also set up a third party identity provider.
- **[Create a Phone Channel](https://help.salesforce.com/s/articleView?id=service.voice_byoa_create_phone_channel.htm&release=264.0.0&type=5)**  
    To configure call routing for voice calls, including Omni-Channel flows and queue routing, and to determine when to create an End User record, create a phone channel. After you create a phone channel, you can set up a caller ID tool to create or reuse an End User record and choose whether to associate the End User record with the number dialed.
- **[Enable Universal Call Recording in an Existing Contact Center](https://help.salesforce.com/s/articleView?id=service.voice_byoa_enable_universal_call_recording_existing_contact_center.htm&release=264.0.0&type=5)**  
    By default, the Universal Call Recording feature is disabled in Amazon Connect contact centers. To enable this feature in a Partner Telephony from Amazon Connect contact center that was created before Spring ’22, update the XML contact center definition file. Then import the XML file into your Salesforce org using the Metadata API to update the contact center setting.
- **[Add and Remove Users in Your Partner Telephony Contact Center](https://help.salesforce.com/s/articleView?id=service.voice_pt_setup_add_users.htm&release=264.0.0&type=5)**  
    After you create a contact center for Salesforce Voice with Partner Telephony or Salesforce Voice with Partner Telephony from Amazon Connect, add users to your contact center. You can add Service Cloud Users who have the Salesforce Voice Contact Center Admin (Partner Telephony) permission set or the Salesforce Voice Contact Center Rep (Partner Telephony) permission set. Remove users who no longer need access.
- **[Report on Your Contact Center](https://help.salesforce.com/s/articleView?id=service.voice_ac_reporting.htm&release=264.0.0&type=5)**  
    Create a CRM Analytics App to report on your contact center’s key performance indicators (KPIs).
- **[Maintain Your Contact Center](https://help.salesforce.com/s/articleView?id=service.voice_ac_maintain.htm&release=264.0.0&type=5)**  
    Follow these steps to keep your contact center and contact flows up to date.
- **[Multi-Org Contact Centers](https://help.salesforce.com/s/articleView?id=service.voice_multi_org.htm&release=264.0.0&type=5)**  
    A multi-org contact center is a setup where you create different contact centers in different Salesforce orgs all backed by the same Amazon Connect instance. Multi-org helps to maintain distinct Salesforce environments while centralizing your telephony infrastructure. The setup process involves executing CloudFormation templates in your AWS account, and importing XML files to configure each org. You can’t create multiple contact centers connected to the same Amazon Connect instance in a single org.