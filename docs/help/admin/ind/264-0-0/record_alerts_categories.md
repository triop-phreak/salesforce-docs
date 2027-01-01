---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c87ba94fbaee469d9c150c1ee1eeab2d13facb123a25f7ed2a8354349f3bd0d
title: Set Up Record Alert Categories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/record_alerts_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.record_alerts_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6fea38d295564111c22663533e75b4056cf4ae72659c8c146a149c59034d580
description: Use categories to organize Record Alerts by priority, severity, or type when they appear for the user.
products:
  - Manufacturing
release: "264"
---
# Set Up Record Alert Categories

Use categories to organize Record Alerts by priority, severity, or type when they appear for the user.

For example, create a category called High Priority. When you create Record Alerts on a person account and add them to the High Priority record alert category, they’re organized together. Record alert categories are recommended for keeping alerts organized, but they're not required.

1. From Setup, in the Quick Find box, find and select **Record Alert Category**.
2. Click **New Record Alert Category** and enter a Label.
    
    For example, enter High Priority.
3. Specify an API Name, if the automatic value isn't right for you, and enter a Description if needed.
4. Select a Severity level and save your changes.
    
    When a user creates a record alert and selects an alert category, the severity value in the alert category is the default value, but the user can change it.

![Record alert category](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-record_alerts-264-0-0-production-enus/6a47dcc1-7428-40ee-ac0e-477f5d751dd1/record_alerts/images/record_alerts_new_category.png)