---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef5f6243ad5e19583804e156d36f704477cd3b551c5e875dad61099a0973ae88
title: History Utility for Lightning Console Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/console_lex_custom_utilities_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.console_lex_custom_utilities_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3656fb4379069b29577ca7d720b77e82a1eb3ace0ab9d60337e265df9444641e
description: The History utility lets your Lightning console users see their recently visited primary tabs and subtabs from a console utility bar.
products:
  - Salesforce Platform
  - Service Cloud
  - Sales Cloud
release: "264"
---
# History Utility for Lightning Console Apps

The History utility lets your Lightning console users see their recently visited primary tabs and subtabs from a console utility bar.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/images/icon_note.png)

Note You can use the History utility only in Lightning console apps, not in Lightning apps with standard navigation. You can’t change the History properties, such as the label and icon.

With the History utility, console users can see their subtabs in context of the workspace tabs they’ve visited (1) and copy links in one click (2). If a tab name is updated, like when a user updates a contact’s name, the history list is updated, too.

![Screen shot of the History utility with primary tabs and subtabs open.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/console/images/console_lex_utility_history.png)

Keep these things in mind when working with the utility.

- The list can display up to 10 workspace tabs at a time, with 10 subtabs under each workspace tab.
- Workspace tabs are listed in the order last visited, with the most recent at the top. Subtabs are listed under their primary tabs in the order first opened.
- If you copy a subtab link, the record opens as a workspace tab.
- If you copy a link and want to share it with other users, make sure that they are logged in to Salesforce before opening the link. Otherwise, the link directs them to the home page instead of the specific record.
- This utility supports pop-out.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/images/icon_tip.png)

Tip The standard Lightning console apps, Service Console and Sales Console, include the History utility by default.

Did your console use the History component in Salesforce Classic? Well, the History utility provides the same functionality for Lightning console apps.

#### See Also

- [Add a Utility Bar to Lightning Apps](https://help.salesforce.com/s/articleView?id=platform.apps_lightning_utilities.htm&type=5&language=en_US)