---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e85d309a11c967172abf96eaf4a9bd68cda34ea4f03af1c787d49fb436df8e54
title: Known Accessibility Issues in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/accessibility_lex_known_issues.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.accessibility_lex_known_issues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 564390645c8e65ae72852b415f8a88a7106c1d3b71dcca112f867625e784efef
description: Learn about known issues for screen readers and Lightning Experience.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Known Accessibility Issues in Lightning Experience

Learn about known issues for screen readers and Lightning Experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions</td></tr></tbody></table>

- When using NVDA, before interacting with a menu or a form’s dropdown list, enable **Focus Mode** on your screen reader. Forms in Lightning Experience use accessible menus instead of standard picklists.
- After closing a dialog, use the browser’s search feature to return to a known point on the page. After you open, interact with, and close a dialog, focus is placed on the button that launched the dialog.
- With VoiceOver on macOS, when you navigate through a list of items in a combo box using arrow keys, the screen reader doesn’t read out the highlighted items.
- Many elements that function as buttons identify themselves as links to screen readers.
- Some interactive components are wrapped in an application role, which can present usability challenges in NVDA and JAWS. These components are tabs, filled-in lookup fields, and interactive lists. If you have issues with these components, use your Tab key to navigate into them rather than your virtual cursor. To use these components as intended, switch to your screen reader’s interaction mode if it doesn’t switch automatically.
- To use a single letter shortcut, such as pressing **e** to edit, you must first press a passthrough key, such as **Caps Lock+3** or **Insert+3** followed by the single letter shortcut.
- Salesforce’s tree grids have limited screen reader support. In particular, NVDA skips over tree grids with the virtual cursor. With VoiceOver, you can navigate to the tree grid using the virtual cursor, but you can’t use the virtual cursor to navigate through the tree grid. We recommend using your Tab key to navigate through a tree grid.