---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cd1ebb3405d91489885ae9a341c96cdec3d2eb1baec6ab29bdce19691494176
title: Ignore Errors While Processing Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_security_privacy_center_ignore_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_privacy_center_ignore_errors.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0f3140bd9b1f70953d4f8ee9ada5715128cad67e56a5ea8367be624a2e5f866
description: Configure your Privacy Center policies to ignore object processing errors. When errors are ignored, the job session continues to the next object on the policy instead of stopping completely. This option is useful if validations or business logic produce errors that you know are safe to ignore. Keep in mind that ignoring object processing errors can cause accidental data loss or modification.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Ignore Errors While Processing Records

Configure your Privacy Center policies to ignore object processing errors. When errors are ignored, the job session continues to the next object on the policy instead of stopping completely. This option is useful if validations or business logic produce errors that you know are safe to ignore. Keep in mind that ignoring object processing errors can cause accidental data loss or modification.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

#### See Also

- [_Salesforce Help_: Ignore Errors During Policy Execution](https://help.salesforce.com/s/articleView?id=xcloud.ignore_processing_errors.htm&type=5&language=en_US)