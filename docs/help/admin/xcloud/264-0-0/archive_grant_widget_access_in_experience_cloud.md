---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d27122090b7e3257f28c110f9afbc886be70666675b396669e7d77a62f8b31d4
title: Grant Access to the Archive Component in Experience Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/archive_grant_widget_access_in_experience_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.archive_grant_widget_access_in_experience_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: feb804a6223c61d4bc0df7a27d9c05cdd1456a9073159f62a97f569409b5c95b
description: To access the Archive component in Experience Cloud, assign users the appropriate permission set.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Grant Access to the Archive Component in Experience Cloud

To access the Archive component in Experience Cloud, assign users the appropriate permission set.

1. Go to Setup.
2. Search for Permission Sets.
3. Clone the Archive View Archived Records permission set.
4. In the cloned permission set, go to Object Settings.
5. Select **Archive Configurations**.
6. Deselect **View All** under Object Permissions.
7. Resolve permission set assignment errors.
    
    When assigning the cloned permission set, this error can appear: "Can't assign permission set to the user. The user license doesn't allow permissions: View All Policies (Deprecated)."

## Resolve Permission Set Assignment Errors

1. Identify the object causing the issue: `ArchivePolicy`.
2. Edit the cloned permission set and then go to Object Settings.
3. Remove the View All Data permission from Policies (Deprecated).
4. Save the changes.
5. Reattempt assigning the cloned permission set.