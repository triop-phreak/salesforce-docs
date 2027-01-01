---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96155bad5fab514156d8b37313a9388a462c00473275e0ab2dc9cc31182828c1
title: Settings for Sankey Diagrams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_t_settings_for_sankey_diagrams_31483.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_t_settings_for_sankey_diagrams_31483.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c075ed3c11f284954bb9ed77fb541951e6b952b2db7aba777bd5d09c83c807f
description: The following Relationship Graph Admin Config tool settings apply to Sankey diagrams.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Settings for Sankey Diagrams

The following Relationship Graph Admin Config tool settings apply to Sankey diagrams.

Sankey diagrams show the relative sizes of flows in systems. In Vlocity Relationship Graphs, relationship strength determines flow size, and the combined strengths of an object's relationships determine node height.

For color options, see the [HTML Color Picker](https://www.w3schools.com/colors/colors_picker.asp). All numeric values represent pixels unless otherwise specified.

**Graph Configuration**

Select a **Graph Theme** to apply a color palette to the nodes and the flows between them.

Specify the **Graph Height** in pixels.

**Node Configuration**

To position the nodes, choose a **Node Alignment**:

- **Justified** — Left aligns all nodes except those without outgoing flows, which are right aligned.
- **Left Aligned** — Positions nodes as far to the left as possible.
- **Right Aligned** — Positions nodes as far to the right as possible.
- **Centered** — Left aligns all nodes except those without incoming flows, which are right aligned.

For alignment examples, see [d3-sankey Alignments](https://github.com/d3/d3-sankey#alignments) on GitHub.

To change the color and thickness of node borders, change the **Stroke Color** and **Stroke Width**.

To change the horizontal width of nodes, change the **Node Width**.

To change the vertical space between nodes, change the **Node Padding**.

**Node Type Information**

Select an object type such as Account, then click **Add** to add a tab for that object to the Node Display Field Configuration.

For each object, select the **General Settings** fields for which values are displayed for each node:

- **Title** — The default field is Name.
- **Subtitle** — Optional. No default field.

See the Settings for All Graph Types for **Tooltip Fields** and **Filter Configuration**.

**Titles**

To change the appearance of node labels, change the **Title Color** and the **Title Length** in characters. Values that exceed this length are truncated with ellipses.