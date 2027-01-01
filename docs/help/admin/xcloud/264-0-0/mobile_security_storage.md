---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9b9197b5435663011fd0817a1876007fc26c25daff5fc26d9a995b301c1cef3
title: Application Data Storage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mobile_security_storage.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_storage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb64df4d348bbbf8985bef8ed9fd1af0a21bed7451f4942aaec2ffe472aecea4
description: A mobile device may be lost or stolen at any time. Since mobile devices are small and designed to be highly portable, they may not remain under the physical control of a trusted person. Therefore, Salesforce provides methods to secure the device data if it passes out of control of the user or the user’s organization.
products:
  - Security
  - Mobile App
  - Cross Cloud
release: "264"
---
# Application Data Storage

A mobile device may be lost or stolen at any time. Since mobile devices are small and designed to be highly portable, they may not remain under the physical control of a trusted person. Therefore, Salesforce provides methods to secure the device data if it passes out of control of the user or the user’s organization.

Salesforce has multiple levels of security at the handheld device level. First, device vendors provide the ability to enforce OS-level password access restrictions on any device apps or data. Users must be required to use the device protection in accordance with the owning enterprise’s security policy. If the device is locked by a strong password, it is difficult for unauthorized persons to do anything with it.

- **[Local Data Protection](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_local_data.htm&release=264.0.0&type=5)**  
    The data stored locally on the device is saved in the device’s embedded memory and never on an external memory card.
- **[Remote Wipe](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_remote_wipe.htm&release=264.0.0&type=5)**  
    An org admin can restrict access to minimize the risk of information loss when a mobile device is compromised.