---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93d5277cc86ad774a1fb5245e7f6e92b70cb294e9ad1701c1771bb5bf9b28aca
title: Set Field-Level Security for Document Type in Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracs_set_field-level_security_for_document_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracs_set_field-level_security_for_document_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 469a6b5836fb04bfc2698c91941fa740f34e354a612eecfd241360b5063eeb10
description: Set the field-level security for the Document Type field so that users can view generated documents in the document viewer.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Set Field-Level Security for Document Type in Salesforce Contracts

Set the field-level security for the Document Type field so that users can view generated documents in the document viewer.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

 
| USER PERMISSIONS NEEDED |   |
| --- | --- |
| To set field-level security for document type: | CLM Admin User |

1. From Setup, go to **Object Manager**.
2. In the Quick Find box, enter Contract Document Version, and then click **Contract Document Version Content Document**.
3. Click **Fields & Relationships**, and then click **Document Type**.
4. Click **Set Field-Level Security**, and then select **Visible** for all the profiles that use the contract document generation feature.
5. Save your changes.

**See Also**

[Field Permissions](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US)