---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4dedd75f70fa7da3463d490c9a78dff18a084731c832ed7a5b3f466f28238471
title: Manage WS-Security Keys and Certificates in Business Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_7_manage_security_keys.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_7_manage_security_keys.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fc4798ef2647868950843b41439408e29ecef4d2ebe50b2c59fd118d58ebe1f
description: Now you can manage WS-Security keys and certificates directly in Business Manager, making it easier to maintain different keys across various environments. This update simplifies key management and enhances security.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Manage WS-Security Keys and Certificates in Business Manager

Now you can manage WS-Security keys and certificates directly in Business Manager, making it easier to maintain different keys across various environments. This update simplifies key management and enhances security.

**How:** Developers and administrators can manage WS-Security keys and certificates in Business Manager. When specifying the `WS_SIG_PROP_KEYSTORE_TYPE` or WS\_ENC\_PROP\_KEYSTORE\_TYPE, use "managed" as the type instead of "jks" or "pcks12".