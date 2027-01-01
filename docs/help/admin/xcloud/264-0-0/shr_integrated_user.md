---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64589bccb1885d3fa498d129277e0f2c539c65d2bb13a66427a2b2f9e1c8d4bf
title: Review Integrated User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_integrated_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_integrated_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36dcba3772e41b147bd4e1d2c6a3000d2ce4b84954290756788cbc7afa0095d1
description: Salesforce uses an Integration User to establish communication between systems. It serves as the "identity" for external applications when they interact with your Salesforce data via APIs. Salesforce configuration lets administrators restrict integration users for API only.
products:
  - Security
release: "264"
---
# Review Integrated User

Salesforce uses an Integration User to establish communication between systems. It serves as the "identity" for external applications when they interact with your Salesforce data via APIs. Salesforce configuration lets administrators restrict integration users for API only.

When properly implemented, administrators can use this configuration for implementing zero trust and least privilege for programmatic access. Lack of the implementation may allow excessive permissions to the integration users, increasing the risk of unauthorized access to the data.

- **[API-Only Access Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_api_only_access.htm&release=264.0.0&type=5)**  
    Restricts system identities, such as integration users, to programmatic access only, enforcing the principle of least privilege for all external integrations.