---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f46b512fdabfff27cd54b9b74fd1393f46618b90a009a386bb57c5bd3f7f8d9e
title: Edit Panel Mode
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_edit_panel_mode_611413.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_edit_panel_mode_611413.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4ce3989017b2af5b6396adb650359f2253ce048d42407fc307f38bb4e1a5862
description: The Edit Panel Mode is designed for specific use cases where products are highly configurable and can have a large number of coverages and attributes.
products:
  - Insurance
release: "264"
---
# Edit Panel Mode

The Edit Panel Mode is designed for specific use cases where products are highly configurable and can have a large number of coverages and attributes.

Example: Health large group products with up to 100 coverages. With this many coverages, the in-line view is very cumbersome to use. Edit Panel Mode creates a side panel that contains the coverage attributes, making it easier to configure coverages as needed.

The Edit Panel Mode currently does not support adding or configuring insured items and parties.

To use **Edit Panel Mode**, you click a coverage and then work from the side panel that appears.

1. Click the coverage you want to change attributes for.
    
    A panel opens to the right of the coverage. This panel lists all attribute categories on the coverage. The attribute categories are initially displayed closed, so the system doesn't have to fetch all data at once.
2. Click the attribute category you want to change attributes in.
    
    All the attributes in the category that are associated with the coverage appear.
3. Make changes to attributes.
4. Click **Save** either at the top or bottom of the right panel.
    
    The changes you made are saved to the quote line item record.