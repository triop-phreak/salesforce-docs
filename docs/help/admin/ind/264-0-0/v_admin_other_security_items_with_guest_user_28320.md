---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 892e6b4e14ab1b4937fa5be15b7c6ff07a0d4cc02ff101a3060d4986d4c73450
title: Other Security Items with Guest User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_other_security_items_with_guest_user_28320.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_other_security_items_with_guest_user_28320.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77a0d0bc360933af40ad7a7fbb537ef0fe9cfaabbf2bc86abc211c9dcadc35d7
description: "Vlocity strongly recommends that you do the following tasks:"
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Other Security Items with Guest User

Vlocity strongly recommends that you do the following tasks:

- Remote Action access control is turned ON. So only a few well designed APIs are exposed to Guest Users (or any user).
- Use Integration Procedures, Dataraptors, and Cards access control via custom settings. So only components designed to be used by a user are accessible by that user.
- Review which Apex classes are accessible by the Guest User (and by any user in general).
- Review the [Organization-Wide Defaults](https://help.salesforce.com/s/articleView?id=sf.security_sharing_owd_about.htm&language=en_US) (OWD).
- Review your [CRUD access configuration](https://help.salesforce.com/s/articleView?id=sf.users_profiles_object_perms.htm&language=en_US) .