---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 863a6607e03f2043a12483d00d6d2e4a9cd1fb806683ab0f0642bad06ab55962
title: Connect the Bitbucket Repo in DevOps Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_bitbucket_connect_repo.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_bitbucket_connect_repo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a48043eae8582f95fb174074e560d40040f1c4bedeb29994bb435586a930b6ed
description: Each DevOps Center project has a corresponding project repository. By connecting the Bitbucket repo to DevOps Center, DevOps Center can interact with the repo to perform operations such as creating feature branches, creating change requests, and committing and merging changes to each pipeline branch (stage).
products:
  - Salesforce Platform
release: "264"
---
# Connect the Bitbucket Repo in DevOps Center

Each DevOps Center project has a corresponding project repository. By connecting the Bitbucket repo to DevOps Center, DevOps Center can interact with the repo to perform operations such as creating feature branches, creating change requests, and committing and merging changes to each pipeline branch (stage).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/images/icon_note.png)

Note This topic is for DevOps Center (Managed Package). If you use Lifecycle Center, see [Connect to the Source Control Repository](https://help.salesforce.com/s/articleView?id=platform.devops_center_connect_source_control.htm&type=5&language=en_US).

1. Launch the DevOps Center app.
2. From the Lightning Experience menu, select **Source Control Systems**.
    
    ![Source Control Systems is the second entry in the Lightning Experience dropdown menu.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/devops_center_setup/images/lex-menu-scs.png)
3. Select **All** in the Source Control Systems list view.
4. Select **Bitbucket**.
5. Click **Connect Repository**.
    
    The first time you connect a Bitbucket repo, you’re prompted to grant access to Bitbucket, so DevOps Center can work with your Bitbucket account. After you go through the authentication process, DevOps Center can make changes on your behalf in your project’s repository.
    
    If you upgraded from a previous version of DevOps Center, it’s possible that the Connect Repository button is missing. [Add it to the page layout](https://help.salesforce.com/s/articleView?id=platform.devops_center_upgrade_update_vcs_layout.htm&release=264.0.0&type=5 "If you upgraded from a previous version of DevOps Center, the Connect Repository button doesn’t always show up in the Source Control System (VCS) page layout. This button is required when initially setting up a source control system vendor, such as Bitbucket.") to provide you the ability to connect to the repository.
6. In the Repository Path box, paste the Bitbucket repo URL, then click **Connect**.

Next: [Create the DevOps Center project associated with the Bitbucket repo](https://help.salesforce.com/s/articleView?id=platform.devops_center_bitbucket_create_project.htm&release=264.0.0&type=5 "After you connect the Bitbucket repository in DevOps Center, create the DevOps Center project associated with this source code repository to help you and your team manage changes for a particular application or customization.").