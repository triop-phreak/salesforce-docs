---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b03665371a8296d5eab9b93e94835512ef54a76a26523d8628616c133e2edc44
title: Grant Access to the Archive Widget in Experience Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/archive_o_grant_widget_access_in_experience_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.archive_o_grant_widget_access_in_experience_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51fcd4070a653a77094223e7cce7075c4abb82db644db4a494865546e6ce0310
description: To access the Archive Widget in the Archive managed package, Experience Cloud users must be assigned the appropriate permission set.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Grant Access to the Archive Widget in Experience Cloud

To access the Archive Widget in the Archive managed package, Experience Cloud users must be assigned the appropriate permission set.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note This content relates to Archive. For Salesforce Archive, see [Store Data Externally with Salesforce Archive](https://help.salesforce.com/s/articleView?id=xcloud.archive_overview.htm&type=5&language=en_US).

This feature is available in Archive Package 22 and later.

## Configure the Permission Set

1. Go to Setup.
2. Search for Permission Sets.
3. Clone the Archive View Archived Records permission set.
4. In the cloned permission set, go to Object Settings.
5. Select **Archive Configurations**.
6. Under Object Permissions, clear the **View All** checkbox.
7. Resolve permission set assignment errors.
    
    When assigning the cloned permission set, this error can appear:
    
    "Can't assign permission set to the user. The user license doesn't allow permissions: View All Policies (Deprecated)."
    
    Follow these steps to resolve it.
    
    1. Identify the object causing the issue: Policies (Deprecated) (`OB_Archiver__ArchivingPolicy__c`).
    2. Edit the cloned permission set and go to Object Settings.
    3. Locate Policies (Deprecated) and remove the View All Data permission.
    4. Save the changes and reattempt assigning the permission set.

## Configure Sharing Settings

1. Go to Setup.
2. Search for Sharing Settings.
3. Click Edit to modify Organization-Wide Defaults.
4. Scroll to Archive Configuration.
5. Set Default Internal Access and Default External Access to `Public Read Only`.
6. Scroll to Policy.
7. Set Default Internal Access and Default External Access to `Public Read Only`.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note The `CommunityListRelatedRecordsArchivedWidget` and `CommunitySingleRelatedRecordsArchivedWidget` widgets must be properly configured for Experience Cloud users.