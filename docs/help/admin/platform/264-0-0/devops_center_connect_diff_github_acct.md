---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3318102f6f67171050d6fb6c601bf8f238b90e23463e83712316d6cc7e018c8a
title: Connect to a Different GitHub Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_connect_diff_github_acct.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_connect_diff_github_acct.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0eaf9a81f8daf8e3428aadc3429c3607f46e9c0f61ed717f92150e9576c9a34
description: When creating or opening a project, all team members log in to GitHub using the account that has access to the repos that your team wants to use with DevOps Center. If you or a team member logged in with the incorrect GitHub account, a team member with Salesforce admin privileges can delete the authorization information so you or the team member can log in using the proper credentials.
products:
  - Salesforce Platform
release: "264"
---
# Connect to a Different GitHub Account

When creating or opening a project, all team members log in to GitHub using the account that has access to the repos that your team wants to use with DevOps Center. If you or a team member logged in with the incorrect GitHub account, a team member with Salesforce admin privileges can delete the authorization information so you or the team member can log in using the proper credentials.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/images/icon_note.png)

Note This topic is for DevOps Center (Managed Package). If you use Lifecycle Center, see [Connect to the Source Control Repository](https://help.salesforce.com/s/articleView?id=platform.devops_center_connect_source_control.htm&type=5&language=en_US).

If you’re using DevOps Center and don’t have a Lightning Experience tab opened, click the Home icon.

1. From Setup, enter Named Credentials in the Quick Find box, then select **Named Credentials**.
2. Click **DevOps Center GitHub**.
3. Under External Data User Authentications, delete the record for the affected user.

When you or the team member returns to DevOps Center and opens the project, this message appears:

```
Background sync is attempting to run but requires you to log in to the source control 
system to continue. Log in...
```

Click **Log in**, click **Connect to GitHub**, and then proceed to log in with the proper GitHub account.