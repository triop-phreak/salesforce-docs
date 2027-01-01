---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1093ea9a2e29bd592fe0938f86fdd238d9811560bbc4b37473a3ab0f56e1f93
title: Review Changes in Bitbucket (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_work_item_change_request_bitbucket.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_change_request_bitbucket.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0acac377f5c318c680ae375e2229db44ee8d5431b0c9fbcd27abd73b3fbc0549
description: Create a change request (pull request) so that a team member can review and approve your changes.
products:
  - Salesforce Platform
release: "264"
---
# Review Changes in Bitbucket (Beta)

Create a change request (pull request) so that a team member can review and approve your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note DevOps Center Bitbucket Cloud support is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot or beta service is at the Customer's sole discretion.

If you plan to perform most of your development work outside of DevOps Center, you can create the change (pull) request directly in the source control system. Be sure to select the pipeline stage’s branch as the base branch instead of `main`.

1. From the work item, click **Create Review** to move the work item to In Review.
    
    DevOps Center creates a change request and automatically opens a pull request for the changes in your work item branch.
2. (Optional) Click View Change Request to open a browser tab showing the pull request in the source control repository, where reviewers can see the file changes.
    
    You can identify that DevOps Center created the change request by the subject line (1) and auto-generated description (2).
    
    ![Pull request in Bitbucket with DevOps Center in subject line and description that indicates DevOps Center created it.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/bitbucket-pr.png)
3. Team members can add comments and have discussion in the pull request about the changes.
4. Go back to DevOps Center.
    
    What you do next depends on whether you merged the pull request in Bitbucket.
    
    - If you didn’t merge the pull request, indicate that the work item is ready to promote.
    - If you merged the pull request, the work item status is updated to **Ready to Promote**. The next step is to complete the promotion in DevOps Center or using Salesforce CLI.