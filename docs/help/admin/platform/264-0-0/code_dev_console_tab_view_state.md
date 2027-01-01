---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ece27ef86c09efcedf8c2abea6a071b818239feaa83cd58245573b87743261bd
title: View State Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/code_dev_console_tab_view_state.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.code_dev_console_tab_view_state.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 314a0942f56f7161a518ffe4b2fe47d611fd15b7c32f3b29baa770da08fde439
description: The View State tab in the Developer Console allows you to examine the view state for a Visualforce page request.
products:
  - Salesforce Platform
release: "264"
---
# View State Tab

The **View State** tab in the Developer Console allows you to examine the view state for a Visualforce page request.

![View State tab in Developer Console](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/code_dev_console_viewstate_tab.png)

The View State tab in the Developer Console works the same as the View State tab in the Visualforce Development Mode footer, except that double-clicking a folder node doesn’t open a usage pie chart window. See “About the View State Tab” in the [Visualforce Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/) for details.

1. From your personal settings, enter Advanced User Details in the Quick Find box, then select **Advanced User Details**. No results? Enter Personal Information in the Quick Find box, then select **Personal Information**.
2. Click **Edit**.
3. Select the Development Mode checkbox if it isn't selected.
4. Select the Show View State in Development Mode checkbox.
5. Click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_note.png)

Note Since the view state is linked to form data, the View State tab only appears if your page contains an `<apex:form>` tag. In addition, the View State tab displays only on pages using custom controllers or controller extensions.

#### See Also

- [Debug Logs](https://help.salesforce.com/s/articleView?id=platform.code_debug_log.htm&release=264.0.0&type=5 "Use debug logs to track events that occur in your org. Debug logs are generated when you have active user-based trace flags, when you run Apex tests, and when executed code or API requests include debugging parameters or headers.")