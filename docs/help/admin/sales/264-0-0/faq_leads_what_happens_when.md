---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2438efe67fd975b0082be64319f088bebe462558e026267cbc767969600790c0
title: What happens when I convert leads?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/faq_leads_what_happens_when.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.faq_leads_what_happens_when.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bc52c01204f518a89756be0f0fbdf4c387f6c8f6da6afeaf290ded56e93d98f
description: When you convert a lead, Salesforce creates an account, contact, and optionally an opportunity, using information from the lead you’re converting.
products:
  - Sales Cloud
release: "264"
---
# What happens when I convert leads?

When you convert a lead, Salesforce creates an account, contact, and optionally an opportunity, using information from the lead you’re converting.

If the lead was also a campaign member, Salesforce associates the campaign member record with the new contact. The converted lead becomes a read-only record. If existing accounts and contacts share the names specified on the leads, you can choose to update the existing accounts and contacts. Salesforce adds information from the lead into empty contact fields; Salesforce doesn’t overwrite existing account and contact data.

When you convert a lead to a new or existing contact, Salesforce adds the contactCreatedByLead or contactUpdatedByLead system field to the contact. You can see these fields in the History related list for the contact. The value of these fields is null; their presence on a contact indicates that the contact was created or updated from a lead.

Salesforce attaches all activities from the converted lead to the resulting account, contact, and opportunity, except activities initiated from a Sales Engagement cadence. If you delete one of these activities from any of the resulting records, Salesforce also removes it from the other records. To restore an activity to all resulting records, remove it from the recycle bin. You can assign the owners of these new records, and schedule follow-up tasks. When you assign new owners, only the open activities are assigned to the new owner. If you have custom lead fields, that information can be inserted into custom account, contact, or opportunity fields. Your admin can also set up your custom lead fields to populate custom account, contact, and opportunity fields automatically. You can’t view converted leads, unless your admin has assigned you the View and Edit Converted Leads permission. However, converted leads do appear in lead reports. Salesforce updates the Last Modified Date and Last Modified By system fields on converted leads when picklist values included on converted leads are changed.

After it’s converted, a lead record is no longer searchable, unless your admin assigned you the View and Edit Converted Leads permission. The new account, contact, or opportunity record created from the converted lead is searchable.