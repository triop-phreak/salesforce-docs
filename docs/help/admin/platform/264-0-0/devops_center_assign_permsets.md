---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 430b9a07db398ae25940c892b4e9fc68a545053e79cd04d1451809efbb38e3de
title: Assign the DevOps Center Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_assign_permsets.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_assign_permsets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71948698268a5338418df7b0ef70757431451eea2d765dd007b0e23ae4cfac1a
description: Assign permission sets to everyone working on your project in DevOps Center. Consider who must change project-level settings (such as adding another work environment) and who needs access to only work items.
products:
  - Salesforce Platform
release: "264"
---
# Assign the DevOps Center Permission Sets

Assign permission sets to everyone working on your project in DevOps Center. Consider who must change project-level settings (such as adding another work environment) and who needs access to only work items.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/images/icon_important.png)

Important If you create your own custom permission sets, make sure that they mirror the access of the required DevOps Center permission sets. As we add more features to DevOps Center with each new package version, the access that our permission sets grant is likely to change over time.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3338e41">Permission Set</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3338e44">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d3338e41 ">DevOps Center</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3338e44 ">
              <p>The base permission set for DevOps Center. Provides the data access and permissions
                needed to manage customizations for DevOps Center work items. Ability to view all connected
                environments and pipelines. </p>
              <p style="margin-bottom:0;">Assign to: all DevOps Center users, including team members
                also assigned the DevOps Center Manager permission set. The two permission sets don’t
                overlap.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d3338e41 ">DevOps Center Manager</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3338e44 ">
              <p>Provides the data access and permissions needed to set up DevOps Center projects,
                environments, and users.</p>
              <p style="margin-bottom:0;">Assign to: team/project managers </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d3338e41 ">DevOps Center Release Manager</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3338e44 ">
              <p>Provides permissions to perform promotions through the pipeline, including deployments
                using Salesforce CLI.</p>
              <p style="margin-bottom:0;">Assign to: release manager and any team members who promote changes
                through the pipeline</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d3338e41 ">sf_devops_InitializeEnvironments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3338e44 ">
              <p>Allows managers of DevOps Center projects to manage the connections to work
                environments. Includes the Modify Metadata Through Metadata API Functions and Customize
                Application user permissions, so the manager can create NamedCredential records.</p>
              <p style="margin-bottom:0;">Assign
                to: team/project managers</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d3338e41 ">sf_devops_NamedCredentials</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3338e44 ">
              <p>Grants access to the named credentials needed to authenticate to environments. Created
                and maintained automatically by DevOps Center.</p>
              <p style="margin-bottom:0;">Assign to: all DevOps Center
                users</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Permission Sets in the Quick Find box, then select **Permission Sets**.
2. Select the **DevOps Center** permission set.
3. Click **Manage Assignments** and then **Add Assignments**.
4. Select the checkboxes next to the names of the users you want assigned to the permission set, and click **Assign**.
5. Click **Done**.
6. Repeat the procedure to assign the sf\_devops\_NamedCredentials permission set to your team members.
7. Add the DevOps Center Manager and DevOps Center Release Manager permission sets to team members who need permissions to configure projects, build pipelines, and promote changes through the pipeline.

#### See Also

- [_Salesforce Help_: Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&type=5&language=en_US)
- [_Salesforce Help_: Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_about.htm&type=5&language=en_US)