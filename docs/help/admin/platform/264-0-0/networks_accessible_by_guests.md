---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a69c65f5d809f5b52890e412896535cd1a700123639937c4997620b24edf84f7
title: Discover Which Records Are Available to Guest Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_accessible_by_guests.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_accessible_by_guests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 434469182fcb5190813d019e54682377b0314bb65ed2f96765165b1a0627bb86
description: Use Authenticated and Guest User Access Report and Monitoring, available for free on AppExchange to see which objects and permissions users can access from your public sites. The report shows you the total number of records per object that users can access. The report also categorizes records owned by users, records shared with manual or Apex sharing, and queue or public group membership information.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Discover Which Records Are Available to Guest Users

Use Authenticated and Guest User Access Report and Monitoring, available for free on AppExchange to see which objects and permissions users can access from your public sites. The report shows you the total number of records per object that users can access. The report also categorizes records owned by users, records shared with manual or Apex sharing, and queue or public group membership information.

Here’s an example of a report.

![The Guest User Access Report, showing which files guest users can access.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/guar1.png)

After you determine which records users can access, you have three options to secure the records:

- If record sharing is due to ownership, reassign the records owned by guest users to other users in your org.
- If record sharing is due to guest user membership in queues or public groups, remove guest users from queues and public groups.
- If record sharing is due to manual or Apex sharing, remove records shared via manual or Apex sharing.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note

Salesforce doesn't own or support the Authenticated and Guest User Access Report and Monitoring AppExchange package. If you have troubleshooting issues, contact the package owner.