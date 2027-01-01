---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9df93da0910095ec586100986fb6a6e5d75c3315a525d2de9d3045cf25f9c2e4
title: Create a Sender Profile to Use with Enterprise Reply Mail Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_create_sender_profile_for_use_with_enterprise_reply_mail_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_sender_profile_for_use_with_enterprise_reply_mail_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a92c21289bdc0d15769b5683a1b1d42d83707143a40a4ab0e4349f9eb5587316
description: In Marketing Cloud Engagement Setup, create a sender profile to use with Enterprise Reply Mail Management. You can use On-Your-Behalf sends or enhanced sender profiles to build dynamic from names as part of your email sends. Enterprise Reply Mail Management can direct these valid replies to the dynamic from names instead of the default email address.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a Sender Profile to Use with Enterprise Reply Mail Management

In Marketing Cloud Engagement Setup, create a sender profile to use with Enterprise Reply Mail Management. You can use On-Your-Behalf sends or enhanced sender profiles to build dynamic from names as part of your email sends. Enterprise Reply Mail Management can direct these valid replies to the dynamic from names instead of the default email address.

1. In Marketing Cloud Engagement Setup, in the Quick Find box, enter profiles, and then select **Sender Profiles**.
2. Click **Create**.
3. In the Properties section, enter a name, description, and external key for the sender profile. The external key is a unique key that you can use to identify the sender profile in API requests.
4. Complete the information in the Sender Information section.
    
    - Sender: The From Name and email that the system uses for sends associated with this sender profile. Choose from these values.
    - - Choose from list: If you select this value, you must select the From name and address from the list of users in the Choose from List dropdown.
        - Use the specified information: If you select this value, you must enter information in the From Name field and From Email field.
            - From Name: For a subscriber-specific from, enter a personalization string. For example, if the From name for a subscriber is stored in the `ownername` attribute, enter %%ownername%%.
            - From Email: Enter the From email address.Both the From Name and the From Email options can use a personalization string, AMPscript, or a static name. Use caution with these elements. Changing your From address to include a domain (such as @example.com) without authentication in place can negatively impact the delivery of your email messages. Authenticate your domain using Sender ID, SPF, or DomainKeys to improve deliverability, reputation, and brand protection. If you purchased the Sender Authentication Package (SAP), use the domain you set up during this process, such as example@email.example.com.
5. Complete the information in the Custom Enterprise Reply Mail Management Settings section.
    
    - Use this Rule Collection: Select to override some account-level Enterprise Reply Mail Management features using the data that follows.
    - - Choose the rule collection to be used in the dropdown.
        - Enter the email address in the Forward Remaining Replies to an Email Address field.
    - Using a Triggered Send: Select a triggered send to forward the remaining replies to in the dropdown. Depending on your account settings, if you don’t select this option the system forwards the raw email to the reply address.
    - Auto-respond to Replies using a Triggered Send - Select this checkbox to automatically reply to an incoming message with a triggered send. Even if you set up the auto-reply feature in Enterprise Reply Mail Management, this feature doesn’t function unless you select the Use Auto Reply checkbox. This option overrides your account settings. Select the triggered send you wish to use in the dropdown.
6. Click **Save**.

#### See Also

- [Create a Sender Profile](https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_sender_profile.htm&release=264.0.0&type=5 "Follow these steps to create a sender profile in Marketing Cloud Engagement Setup.")
- [Create a Sender Profile](https://help.salesforce.com/articleView?id=mktg.mc_es_create_sender_profile.htm&language=en_US)