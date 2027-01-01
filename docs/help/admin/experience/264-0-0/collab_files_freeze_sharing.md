---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39618e577768075dba8057da2f8c9732c77d4a9758ff2fdd55bae9a8210aea1f
title: Prevent Others from Sharing and Unsharing a File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_files_freeze_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_files_freeze_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c685ad274ac41265ce226f22c56192088ac54f1757b383ab71e2b9c1b72c3e7
description: You can prevent others from sharing and unsharing a file that you own. Preventing others from sharing or unsharing doesn’t affect existing shares.
products:
  - Experiences
release: "264"
---
# Prevent Others from Sharing and Unsharing a File

You can prevent others from sharing and unsharing a file that you own. Preventing others from sharing or unsharing doesn’t affect existing shares.

1. On **Files** home, find the file you want.
2. Go to **Sharing Settings** or **Share File** for the file. (Or, if the file is in a library, open the Content Detail page from the **Libraries** tab.)
3. Select the checkbox **Prevent others from sharing and unsharing**.
4. Click **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_example.png)

Example

Let’s say I post a file in Chatter, and share it with a private group. I’m okay with members of the group having access to the file, but I don’t want them to share it further. I can prevent sharing and unsharing so that the existing shares remain but new ones can’t be added, except by me or an admin.

You can also prevent others from sharing and unsharing a file in the API by using the SharingOption field on ContentVersion and other objects.