---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85684f1cea3ed2e1f2159198da5f42da143a31a5bcefdeaa45bebc7c41906c55
title: Choose Lists or Data Extensions as an Information Source for Multiple Email Addresses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_choose_list_or_de_multiple_email_addresses.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_choose_list_or_de_multiple_email_addresses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b270ff02f55f4cf825b2951debdbad3108fb293e7c32952b84355709cf3a5fcc
description: Choose to use lists or data extensions as the information source when you send email messages from multiple email addresses.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Choose Lists or Data Extensions as an Information Source for Multiple Email Addresses

Choose to use lists or data extensions as the information source when you send email messages from multiple email addresses.

1. Select whether to use list attributes or data extensions attributes to store your send classification information. This step depends primarily on how you organize information in your Engagement account. Contact your Marketing Cloud Engagement admin for more help.
2. Ensure that the list or data extension that you choose includes these attributes.
    - EmailAddress: this attribute holds the specified contact’s email address
    - FirstName: this attribute holds the specified contact’s first name
    - LastName: this attribute holds the specified contact’s last name
    - FromName: this attribute holds the From name for the email message sent to the contact
    - FromEmailAddress: this attribute holds the From email address for the email message sent to the specified contact
    - Value: this attribute holds the subject line used for each email message
    - Key: if your account uses the subscriber key feature
3. Import the information used for the send into the list or data extension.

Your list or data extensions contain the contact information used in the send. They also include the From information used to direct each contact to a specific email address and From name.