---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4332412e2cb6b7aa9a83593fa17a4d2a3b241f968d68424e2fd80933dab5eddc
title: Customize the Highlights Panel in the Health Cloud Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_highlights_panel.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_highlights_panel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d195cded4dfa439dcd65eb3734e14e99c4d5dd93e0df3b0ef5336d9671a7daf
description: The Highlights panel contains information you want front and center, such as the patient's contact information, Medical Record Number, and the name of the care coordinator or other internal person who's responsible for tracking this patient. Customize the Highlights panel to show the information that's most pertinent for your organization.
products:
  - Health
release: "264"
---
# Customize the Highlights Panel in the Health Cloud Console

The Highlights panel contains information you want front and center, such as the patient's contact information, Medical Record Number, and the name of the care coordinator or other internal person who's responsible for tracking this patient. Customize the Highlights panel to show the information that's most pertinent for your organization.

Information on the Highlights panel comes from a compact layout. To customize the Highlights panel in the Health Cloud Console, clone and then customize the default compact layout for the person account object:

1. From the object management settings for person account, go to compact layouts.
2. Click the **System Default** layout, then click **Clone**.
3. Enter a label and name, and choose the fields to display.
4. Save your work.
5. Click **Compact Layout Assignment** and set your new Compact Layout as the assigned layout for Primary Contact Layout and Record Types.
6. Save your work.

#### See Also

- [Compact Layouts](https://help.salesforce.com/s/articleView?id=platform.compact_layout_overview.htm&type=5&language=en_US)