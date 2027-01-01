---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5cada7a31c7f8c3e05e2c69cca98a9993462bb30cfbccb6aced2301a6466cdc3
title: Get Started as a Team Member in Lifecycle Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/next_gen_devops_center_team_member_get_started.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_team_member_get_started.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33be814abe0880d1916de58b61319cabd81afff1398394e1e4b4a793d3357cf3
description: After your team manager or Lifecycle Center Admin sets up Lifecycle Center, they notify you when the Lifecycle Center org is ready. As part of the setup process, they create one or more projects, pipelines, and work items. They also add each team member’s source-tracked development environment.
products:
  - Salesforce Platform
release: "264"
---
# Get Started as a Team Member in Lifecycle Center

After your team manager or Lifecycle Center Admin sets up Lifecycle Center, they notify you when the Lifecycle Center org is ready. As part of the setup process, they create one or more projects, pipelines, and work items. They also add each team member’s source-tracked development environment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not Available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren’t part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5425e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5425e92 ">To commit changes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5425e92 ">Customize Application in your development org</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5425e92 ">To manage work items:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5425e92 ">Lifecycle Center User in Lifecycle Center Hub org</td>

          </tr>
        </tbody>
      </table>

- Confirm that your admin added you as a Lifecycle Center user and assigned the required permission sets.
- Confirm that you can access your team’s source control repository and log in with the account your team uses for Lifecycle Center.
- Review the source control documentation if you’re new to source control. If you plan to use GitHub, see [Trailhead: Git and GitHub Basics](https://trailhead.salesforce.com/content/learn/modules/git-and-git-hub-basics) and [Work with the GitHub Workflow](https://trailhead.salesforce.com/content/learn/modules/git-and-git-hub-basics/work-with-the-git-hub-workflow). See [Source Control Setup](https://help.salesforce.com/s/articleView?id=platform.devops_center_source_control_setup.htm&release=264.0.0&type=5 "Lifecycle Center uses your source control as the single source of truth for all metadata and configuration data changes across your pipeline. A repository stores your project work files, including code, text, images, and so on.").

1. Log in to the org where the Lifecycle Center Admin has set up Lifecycle Center.
    
    If needed, contact your Lifecycle Center Admin or Salesforce admin for org details and credentials.
2. From the App Launcher, open Lifecycle Center.
3. In Lifecycle Center, connect to your source control.
4. Click the **Projects** tab, then select the project assigned to you.
    
    ![The Projects tab and work item WI-000049 on the API Updates project record page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/next_gen_devops_center_project.png)
5. In the Work Items pane, click the ID of a work item assigned to you.
6. Review the work item details, such as the description, status, and the connected development environment.
7. (Optional) Manage your work items.
    - To track additional work, create a work item. See [Create and Assign Work Items](https://help.salesforce.com/s/articleView?id=platform.devops_center_create_assign_work_items.htm&release=264.0.0&type=5 "Use work items to track the progress of changes related to specific objectives, such as user stories or issue fixes. Work items help teams manage changes and releases by providing visibility into the status and progress of changes.").
    - To add details or update an assignment, update an existing work item.

Go to your development environment, connect to Lifecycle Center from DX Inspector, and start your work. Make your changes, review tracked metadata and data in DX Inspector, and commit the changes to the assigned work item. 

- **[Manage Work Items](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_manage_work_items.htm&release=264.0.0&type=5)**  
    Use work items to track the progress of changes created for a specific task, such as a user story, feature, or issue. Tracking releases through work items makes it easier to monitor progress and identify concerns.

#### See Also

- [DX Inspector](https://help.salesforce.com/s/articleView?id=platform.devops_center_dx_inspector.htm&release=264.0.0&type=5 "Connect your development environment directly to your Lifecycle Center project to manage work items and track changes without leaving your org.")