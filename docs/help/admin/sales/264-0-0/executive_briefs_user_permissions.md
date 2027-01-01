---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 714332e667abfa62e272de8276c180c1d8dab1784074e2874dfbe3e7fdbccf2e
title: Executive Briefs User Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/executive_briefs_user_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.executive_briefs_user_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8e5b02d94908c98b80ceddae5e35b194570b72419a78a67b70c0eab03cca2f8
description: Executive Briefs uses permission sets to control who can configure briefs and who can receive them. This topic describes what each role can do.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Executive Briefs User Permissions

Executive Briefs uses permission sets to control who can configure briefs and who can receive them. This topic describes what each role can do.

## Admin Access

Any admin or sales operations user with access to Salesforce Go setup can:

- Create, edit, and delete Executive Briefs.
- Activate and deactivate briefs.
- Add and remove subscribers.
- Assign the Executive Briefs permission set to users.

Any admin with this access can delete or modify a brief created by another admin.

## Subscriber Access

To receive Executive Briefs, a user needs the Momentum Premium Conversation Capture and Intelligence permission set assigned. This permission set includes all Momentum Premium features and the Momentum capabilities those features need, such as call capture and insight generation. Assign this permission set from the Executive Briefs page in Salesforce Go setup.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note If a user loses the permission set, Executive Briefs automatically unsubscribes them from the brief. They don't receive the brief again unless the admin reassigns the permission.

A subscriber with this permission set can:

- Receive scheduled briefs in Slack.
- Unsubscribe from a brief in Slack.

A subscriber can't:

- View, modify, or delete brief configuration data, including the brief's name, delivery schedule, or list of other recipients.
- See briefs based on insights outside their role hierarchy. A brief only includes insights from the subscriber's own calls and from the calls of people who report to them.