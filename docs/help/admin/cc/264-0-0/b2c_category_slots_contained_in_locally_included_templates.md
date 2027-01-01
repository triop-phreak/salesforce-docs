---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3904059973cbd9dc90fad94170cddfb7fd9feb1c293d79973a4b0f527301f67c
title: Category and Folder Slots Contained in Locally Included Templates in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_category_slots_contained_in_locally_included_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_category_slots_contained_in_locally_included_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c47802c4a2bf37851e1b1359d88a0c7c79e4ac8f683216e72725eeba84789797
description: Salesforce B2C Commerce tools find and show slots that are directly referenced in the category rendering template
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Category and Folder Slots Contained in Locally Included Templates in B2C Commerce

Salesforce B2C Commerce tools find and show slots that are directly referenced in the category rendering template

Suppose that a merchant wants to use a _category landing page_ (which is assigned as the rendering template) for a specific category. The landing page contains an include file. The include file contains another category content slot that is relevant to the category. Unfortunately, this configuration doesn't work. The included slot isn't listed.. If the slot is moved to the landing page (not the include) it appears.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note

The same constraint is also true of folder configurations. If a folder rendering template contains an include file that contains a folder content slot, the included slot isn't listed in Business Manager.

Landing page: `<isinclude template="rendering/category/categoryheader" />`

Header include: `<isslot id="cat-landing-slotheader" context="category" description="Category Heading Banner" context-object="${pdict.ProductSearchResult.category}" />`

Workaround

The solution is to put the following code in the category rendering template:

`<isif condition=${false}>`

`<isslot id="cat-landing-slotheader" context="category" description="Category Heading Banner" context-object="${pdict.ProductSearchResult.category}" />`

`</isif>`

The header include contains the actual slot:

`<isslot id="cat-landing-slotheader" context="category" description="Category Heading Banner" context-object="${pdict.ProductSearchResult.category}" />`