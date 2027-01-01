---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed3576ffe3ebdf4b1295e82d6f879b21c6282f66a04b6a8fbe6c14b2da5cbea0
title: Encrypt Experience Cloud Site Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_encryption.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_encryption.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f050b10313e91dbb9b932e6b7ba9de08682f5ae34e86ef56be62b57237cd8a7a
description: You can add a measure of security to your Experience Cloud sites by encrypting files, attachments, and supported fields.
products:
  - Experiences
release: "264"
---
# Encrypt Experience Cloud Site Data

You can add a measure of security to your Experience Cloud sites by encrypting files, attachments, and supported fields.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Beginning with Spring ’17, Shield Platform Encryption no longer masks encrypted data in the presentation layer. This change can affect some users’ ability to work with encrypted data. If you have data you don’t want specific users to see, revisit their [field-level security settings](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US), [organization-wide sharing defaults](https://help.salesforce.com/s/articleView?id=platform.security_sharing_owd_about.htm&type=5&language=en_US), and [object permissions](https://help.salesforce.com/s/articleView?id=platform.users_profiles_object_perms.htm&type=5&language=en_US).

Keep the following things in mind:

- You can encrypt data in Experience Cloud sites, but not in legacy portals.
- If you’re using Classic Encryption, data in encrypted custom fields is still masked.
- Your site’s specific settings for personally identifiable information (PII) apply regardless of whether data is encrypted.
- Data encryption doesn't change anything about the site user experience. However, encrypting the Account Name field affects how users' roles are displayed to admins. Normally, a site user’s role name is displayed as a combination of their account name and the name of their user profile. When you encrypt the Account Name field, the account ID is displayed instead of the account name.
    
    For example, when the Account Name field isn’t encrypted, a user belonging to the Acme account with the Customer User profile would have a role called Acme Customer User. When Account Name is encrypted, the role is displayed as something like 001D000000IRt53 Customer User.

#### See Also

- [Which Standard Fields Can I Encrypt?](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_standard_fields.htm&type=5&language=en_US)
- [Strengthen Your Data's Security with Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_overview.htm&type=5&language=en_US)