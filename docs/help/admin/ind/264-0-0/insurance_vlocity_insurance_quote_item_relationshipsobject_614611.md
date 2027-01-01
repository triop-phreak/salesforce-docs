---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19315afaa669cd30cf1b53b66539cc7bb0daadcab1bb06442082a8b64edef2a3
title: Insurance Quote Item Relationships Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_vlocity_insurance_quote_item_relationshipsobject_614611.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_quote_item_relationshipsobject_614611.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32a347f7b8aba783f3c2b424194d7aa6e6361b2daa40fab9f9859a4b867d627f
description: The Quote Item Relationships object is an object that holds the table that's used for many-to-many quote line item relationships only. It creates a structure that lets Vlocity store driver data only one time.
products:
  - Insurance
release: "264"
---
# Insurance Quote Item Relationships Object

The Quote Item Relationships object is an object that holds the table that's used for many-to-many quote line item relationships only. It creates a structure that lets Vlocity store driver data only one time.

In the quote line item, the Subparent Id field is left blank for insured parties, and this table is populated. This makes it possible to store insured parties only one time. This structure is specific to a quote line item structure that looks like this:

Insured party = child of insured item = child of root product

You can access Quote Item Relationship objects from the Related tab of a quote line Item.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Vlocity uses this object only in quotes with a multi-item structure that includes grandchild insured parties.

If you don't see this object, this quote doesn't use that structure.

The key quote item relationship fields are:

- Name
    
    Name of the insured party in this relationship.
- Parent Quote Line Item
    
    The quote line item Id of the insured item this insured party is attached to in this relationship.
- Child Quote Line Item
    
    The quote line item of this insured party.
- Attribute Selected Values
    
    The attributes and values that the customer set for this insured party.