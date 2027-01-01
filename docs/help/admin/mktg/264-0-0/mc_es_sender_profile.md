---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b0f0eaa6e9912d782f57c9af831d75180cbfba055271723a18681c9c1d94f45
title: Sender Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_sender_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_sender_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96e62653b6ca1ccbe89d7a91cfb77c5a40c74faac599c45a70ae17edb518b651
description: A sender profile specifies the From information for a send in a central location. Email Studio reuses that information across multiple sends without requiring selection each time. The sender profile contains the name and address that the message appears to be from in the subscriber's email client.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Sender Profile

A sender profile specifies the From information for a send in a central location. Email Studio reuses that information across multiple sends without requiring selection each time. The sender profile contains the name and address that the message appears to be from in the subscriber's email client.

Select a sender profile when you create a send classification. You can override the sender profile on the send classification when you include the send classification in a message interaction.

When you create a sender profile, choose a user from your account. The system gets the name and email address from the user profile to use as the From information in the email send. You can also choose to enter a From name and email address, which don’t have to appear on a user profile.

If you choose a sender profile from a dropdown and change that From Name or From Email Address, those changes reflect in the created sender profile. The sender profile still uses the original From email address and From name for that sender profile, not any updated fields.

If you enable the Subscriber-Specific From feature, create a subscriber attribute or data extension to contain the subscriber-specific from information before performing this procedure. After you create a data extension containing From addresses, you can use an AMPscript lookup function to dynamically set the From name and From address. When using AMPscript, add a fallback address to populate the From email address at send time in cases where the addresses in your data extension are unverified. The Fallback address must be verified and sendable or the Fallback address fails at send time.

```
%%=Lookup("ReplyInformation","Name","State", state)=%%
```

You can create an extra attribute or field on your sendable list or data extension and enter a standard substitution string in these fields, such as %%FromName%%.

This feature requires enablement for your account. Enabling this feature helps you to more effectively manage your replies by providing more options. Contact your account executive to enable this feature.

#### See Also

- [Domain Verification for Marketing Cloud Email](https://help.salesforce.com/articleView?id=mktg.mc_es_domain_verification.htm&language=en_US)