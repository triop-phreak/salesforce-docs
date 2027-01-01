---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83ded6d3e5fd926b8cde5e6da462e73444b95334316334b8486b141f087a912c
title: How are lead fields mapped to other fields during conversion?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/faq_leads_how_are_lead.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.faq_leads_how_are_lead.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45218f4e9d4570b5b09fda407cf69070ad9eb316dd556c209bd6f8034e435b27
description: When you convert a lead, data in standard lead fields is transferred into standard account, contact, and opportunity fields. For custom lead fields, the data is mapped to custom account, contact, and opportunity fields as specified by your admin.
products:
  - Sales Cloud
release: "264"
---
# How are lead fields mapped to other fields during conversion?

When you convert a lead, data in standard lead fields is transferred into standard account, contact, and opportunity fields. For custom lead fields, the data is mapped to custom account, contact, and opportunity fields as specified by your admin.

Any standard lead picklist fields that are blank inherit the default picklist value for accounts, contacts, and opportunities. If you use record types, all records created during lead conversion adopt the default record type for the owner of the newly created account, contact, and opportunity.