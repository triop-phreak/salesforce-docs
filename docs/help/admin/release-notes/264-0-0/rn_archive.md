---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b095ff8a5fd40659a799d515a5d5102b7671d6ea4ff80538290a616d0aea7a83
title: Archive App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_archive.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_archive.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eaa0ed1d2df9a4e68bfca829e531427af50f505e5142b8aae9515bf3cfe20a7e
description: Manage growing data volumes and improve system performance by autoarchiving old or inactive data. Keep only important and reliable information in production.
products:
  - Cross Cloud
release: "264"
---
# Archive App

Manage growing data volumes and improve system performance by autoarchiving old or inactive data. Keep only important and reliable information in production.

- **[Use Archive in Your Preferred Language from 18 Options](https://help.salesforce.com/s/articleView?id=release-notes.rn_archive_languages.htm&release=264.0.0&type=5)**  
    The Archive App shows its interface text and system messages in 18 languages, so your users work in the language they're most comfortable with. Each user selects a language in their personal settings, and no admin setup is required.
- **[Check Your Encryption Key Status in Archive Settings](https://help.salesforce.com/s/articleView?id=release-notes.rn_archive_encryption_key_status.htm&release=264.0.0&type=5)**  
    Archive Settings shows the status of the Shield Platform Encryption key that protects your archived data. The status can be Active, Encrypting, Decrypting, or Key Inactive. Monitor it so you can restore access quickly if the key becomes inactive.
- **[Archive the Latest Supported Objects and Fields](https://help.salesforce.com/s/articleView?id=release-notes.rn_archive_latest_objects_fields.htm&release=264.0.0&type=5)**  
    When you create an archive policy, you can now select the latest objects and fields your org supports. Archive automatically keeps up with your org's API version, so newly supported objects and fields are available to select after your org moves to a newer version. Previously, Archive used a fixed API version, so they didn't appear in the policy creation workflow until an Archive update raised the version.