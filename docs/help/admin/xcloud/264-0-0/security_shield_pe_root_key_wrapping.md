---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb3757676ce6fb977805e4b6e307ef9e67908c383a1346e15175d03375c601ea
title: Root Key Wrapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_root_key_wrapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_root_key_wrapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17a5d6912fc851b2351f68a20078896c3a5d7033d4cf91fcde1bf127b8fa7ee7
description: Some of the Shield Platform Encryption features, like Search Index Encryption, make use of a customer controlled root key for DEK wrapping.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Root Key Wrapping

Some of the Shield Platform Encryption features, like Search Index Encryption, make use of a customer controlled root key for DEK wrapping.

Root keys are stored on either a Salesforce controlled KMS, or on a supported external KMS chosen by the customer. The KMS uses the root key to wrap the data encryption key during transport. Shield Platform Encryption calls out to the appropriate KMS to request that a key be wrapped for storage or unwrapped for use.