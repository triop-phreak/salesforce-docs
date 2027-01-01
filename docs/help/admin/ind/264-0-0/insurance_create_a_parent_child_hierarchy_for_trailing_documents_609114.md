---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42d9107c8dbe952d4b8e5b6e30c1f17cd706ad395ad58dfa33773905323df94c
title: Create a Parent-Child Hierarchy for Trailing Documents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_a_parent_child_hierarchy_for_trailing_documents_609114.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_a_parent_child_hierarchy_for_trailing_documents_609114.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22ddaf261797775bde27ea87257ea635c4f420f78670bec2cc18cad4489e5e0f
description: Organize documents associated with different objects within directories. To create the directories, use a custom formula field named UniqueField in the Trailing Document Placeholder object.
products:
  - Insurance
release: "264"
---
# Create a Parent-Child Hierarchy for Trailing Documents

Organize documents associated with different objects within directories. To create the directories, use a custom formula field named UniqueField in the Trailing Document Placeholder object.

When you set up the formula options, add one for each object for which you want a parent-child relationship. In the case of trailing documents, the parent is the object, and the children are the documents.

This example includes parent-child formulas for Quote and Case:

![Custom field with parent-child formulas highlighted in the Formula Options section](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/s-t/tralingdocobject_uniquefield.png)