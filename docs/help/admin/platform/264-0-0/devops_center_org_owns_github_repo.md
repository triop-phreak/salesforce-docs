---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2ceb85f6d5f07b7f8a0f87dc0bb13ac095ae5821263081efb26e5c9d91f5554
title: If an Organization Owns the GitHub Repo
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_org_owns_github_repo.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_org_owns_github_repo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d67d93b7f2e0a54b28ee20e19e0df9ed62815efe132396c0bb1441f7c909e3fc
description: GitHub repos owned by an organization aren’t visible in DevOps Center until an organization account owner provides access.
products:
  - Salesforce Platform
release: "264"
---
# If an Organization Owns the GitHub Repo

GitHub repos owned by an organization aren’t visible in DevOps Center until an organization account owner provides access.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/images/icon_note.png)

Note This topic is for DevOps Center (Managed Package). If you use Lifecycle Center, see [Set Up GitHub as Your Source Control](https://help.salesforce.com/s/articleView?id=platform.devops_center_set_your_source_control.htm&type=5&language=en_US).

1. Authenticate to GitHub through DevOps Center.
2. In GitHub, provide access to both Salesforce Integration applications.
    
    Each integration application corresponds to the login mechanism used to authenticate to the org: `test.salesforce.com` or `login.salesforce.com`. The integration app for `test.salesforce.com` provides integration across your GitHub repo, DevOps Center, and development environments (scratch orgs and sandboxes). The integration app for `login.salesforce.com` provides integration across your GitHub repo, DevOps Center, and non-sandbox orgs (production and Developer Edition orgs).
    
    If you see only one Salesforce Integration application, you have connected to environments that use only one of the login mechanisms.
    
    1. In your personal GitHub account, go to **Settings**.
    2. Click **Applications**, then select **Authorized OAuth Apps**.
    3. Click **Salesforce Integration Application**.
    4. Find the organization that owns your repo, then click **Request**.
    5. (If applicable) Repeat steps for the other Salesforce Integration Application.
3. After the GitHub repository owner approves your request for access, open the DevOps Center org.
    1. If you’re in DevOps Center, click the Home icon to get to the org’s home page.
    2. Click your profile icon, then select **Settings**.
    3. Click **Authentication Settings for External Systems**.
    4. Delete **DevOps Center GitHub**.
4. Now, you can proceed to [Create a GitHub Project](https://help.salesforce.com/s/articleView?id=platform.devops_center_create_projects.htm&release=264.0.0&type=5 "Create a GitHub project to help you and your team manage changes for a particular application or customization.").