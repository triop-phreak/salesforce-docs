---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c106cc9dde5b5dc7b43641a378f07ef1941e5fc6dcffb061662f892fa908c3c
title: Provide Apex Class Access Permission for Standard Archive Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/archive_o_provide_apex_class_access_permission.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.archive_o_provide_apex_class_access_permission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b409c4ee2868ce3e7e5924da3b30bbe9e9ca63b18cbffe14298a60dae262717
description: Apex Code provides functions that need to run the Archive managed package. Apex Code is a programming language created by Salesforce that is used on the Lightning Platform API.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Provide Apex Class Access Permission for Standard Archive Users

Apex Code provides functions that need to run the Archive managed package. Apex Code is a programming language created by Salesforce that is used on the Lightning Platform API.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note This content relates to Archive. For Salesforce Archive, see [Store Data Externally with Salesforce Archive](https://help.salesforce.com/s/articleView?id=xcloud.archive_overview.htm&type=5&language=en_US).

1. Go to Setup > Permission Sets.
2. Select **New**.
3. Give the permission set a name and API Name.
4. Select **Save**.
5. From the Permission Set Page, select **Apex Class Access**.
6. Select **Edit**.
7. Add all the classes that start with `OB_Archiver`.
8. Select **Save**.
9. From the Permission Set Page, select **Manage Assignment** and **Add Assignments**.
10. Select the Users you want to give access to.
11. Select **Assign**.
12. Select **Done**.