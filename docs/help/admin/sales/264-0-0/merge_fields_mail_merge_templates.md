---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc1558c0512d6d1ce1609c26d7f6267b9010192bcd002c4c594af1c36879f1da
title: Considerations for Creating Extended Mail Merge Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/merge_fields_mail_merge_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.merge_fields_mail_merge_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8825247ca472180d5d7a33d4383b3818b1be0db739f407b7b4c2584888003ed
description: When you use merge fields in mail merge templates, you can incorporate data from your records into the mail merge templates you create in Microsoft Word. It’s a good idea to understand how merge fields work so that you know what to expect in your merged documents.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Creating Extended Mail Merge Templates

When you use merge fields in mail merge templates, you can incorporate data from your records into the mail merge templates you create in Microsoft Word. It’s a good idea to understand how merge fields work so that you know what to expect in your merged documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic (not available in all orgs)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Starter Suite</strong> Edition</td></tr></tbody></table>

- To use Extended Mail Merge in Salesforce Classic, contact Salesforce Customer Support.
- Extended Mail Merge supports Microsoft Word 2007.
- Extended Mail Merge doesn’t support templates saved in .dotx file formats.
- Users can only generate mail merge documents for fields that are accessible to them via page layout and field-level security settings.
- Extended mail merge doesn’t support formatting from rich text area fields.
- You can use custom Contact or Lead fields for merging, but only for documents generated from that field’s object. For example, a custom Lead field can only be used for templates for leads.
- Merge fields for products on opportunities are only available to organizations that have enabled products.
- Approval Process merge fields can be used in email templates, but not mail merge templates.
- Campaign and campaign member merge fields can’t be used in mail merge templates.