---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc946fa1a4b7454e284afe59791053cbf801fdd80e6f7826c8a872f35531c18f
title: View or Modify a Dashboard JSON File
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_json/guides/bi-dbjson-modify.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-modify.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29359c4ce483b50b1ab85113b45645f6f9e5999edd8337834cbfd6eebcec0cf4
products:
  - CRM Analytics
---

# View or Modify a Dashboard JSON File

Use the JSON Editor to modify the JSON for a dashboard or lens.

| Required Editions                                                                                                                                                           |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in Salesforce Classic and Lightning Experience.                                                                                                                   |
| Available with CRM Analytics, which is available for an extra cost in **Enterprise**, **Performance**, and **Unlimited** Editions. Also available in **Developer** Edition. |

| User Permissions Needed                           |                                          |
| ------------------------------------------------- | ---------------------------------------- |
| To modify the JSON file that defines a dashboard: | Create and Edit CRM Analytics Dashboards |

JSON Editor displays the JSON of a lens or dashboard and lets you quickly see the effect of your edits in the running asset.

1.  To access JSON Editor, open the lens or dashboard you want to edit, and press CTRL+E for PCs or CMD+E for Macs.

2.  Modify the JSON in the editor. You can use standard keyboard shortcuts for editing functions and search.

3.  To go back to the user interface and see how edits to the JSON appear in the lens or dashboard, click **Done**.

4.  To retain your edits, save the lens or dashboard. Changes made in the JSON editor are not saved until you explicitly save the lens or dashboard.

## Next Steps

In JSON Editor, the following shortcuts let you perform basic actions from your keyboard.

| JSON Editor Keyboard Shortcut             | Description                                                       |
| ----------------------------------------- | ----------------------------------------------------------------- |
| CRTL+3 (Windows); CMD+3 (Mac)             | Disregard changes and load the original JSON                      |
| CRTL+X (Windows); CMD+X (Mac)             | Cut                                                               |
| CRTL+C (Windows); CMD+C (Mac)             | Copy                                                              |
| CRTL+V (Windows); CMD+V (Mac)             | Paste                                                             |
| CRTL+Z (Windows); CMD+Z (Mac)             | Undo                                                              |
| SHIFT+CRTL+Z (Windows); SHIFT+CMD+Z (Mac) | Redo                                                              |
| CRTL+F (Windows); CMD+F (Mac)             | Search (RegExp, case-sensitive, or whole word searches available) |
| CRTL+E (Windows); CMD+E (Mac)             | View dashboard with changes to JSON                               |
