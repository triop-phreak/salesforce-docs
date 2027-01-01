---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f536ba08233faa7e2055a08ddd24f7f91330868480284456f6c005114c82902
title: Verify Archive Managed Package Installation and Functionality
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/archive_o_verify_archive_install_and_functionality.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.archive_o_verify_archive_install_and_functionality.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95605a391874d73eb031063705f255e673240435b33d199b389fbe2de1cbfe6d
description: Designate an active admin with the permission sets to run policies in the Archive managed package.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Verify Archive Managed Package Installation and Functionality

Designate an active admin with the permission sets to run policies in the Archive managed package.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note This content relates to Archive. For Salesforce Archive, see [Store Data Externally with Salesforce Archive](https://help.salesforce.com/s/articleView?id=xcloud.archive_overview.htm&type=5&language=en_US).

1. Log in to Salesforce as an admin.
2. Go to **Setup** | **Connected Apps OAuth Usage**.
3. Verify the Archive app is on the list and isn't blocked.
4. If blocked, uninstalled, or the running user needs to be changed, complete these steps.
    1. Go to **Users**.
    2. Select the user to manage permissions for.
    3. Click **Permission Set Assignments**
        
        The User Setup page opens.
    4. Click **Edit Assignments**
    5. Validate that the selected user has the Archive Admin permission set enabled.
5. Assign the Archive permission sets.
6. Click **Save**.