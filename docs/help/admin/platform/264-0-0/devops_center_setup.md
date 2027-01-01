---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c01cfea821b763e550be246931e9629ab488e0d702358bf6d109e0d52a8daa97
title: Install and Configure DevOps Center (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1623bcf17238e764a42799d5428ed790866b28e9956a6f2f40f52adc40688cfc
description: A Salesforce admin or user with the appropriate permissions can install DevOps Center (Managed Package). A Salesforce admin or user who is assigned the DevOps Center Manager permission set can configure DevOps Center.
products:
  - Salesforce Platform
release: "264"
---
# Install and Configure DevOps Center (Managed Package)

A Salesforce admin or user with the appropriate permissions can install DevOps Center (Managed Package). A Salesforce admin or user who is assigned the DevOps Center Manager permission set can configure DevOps Center.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong> (API access required), <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Government Cloud Plus</strong> as interoperable. Turning on DevOps Center in Government Cloud Plus orgs can send data outside the authorization boundary. Contact your Salesforce account executive for more details.</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. DevOps Center <em>is</em> supported in orgs in the EU that aren’t part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3068e102">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3068e102 ">To install and configure DevOps Center:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3068e102 ">“Download AppExchange Packages”</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/images/icon_note.png)

Note This document applies to DevOps Center (Managed Package). Setup differs in Lifecycle Center. For Lifecycle Center setup steps, see [Set Up Next Generation DevOps Center.](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_setup.htm&language=en_US)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/images/icon_important.png)

Important You can’t install DevOps Center in a sandbox.

To install DevOps Center in a Professional Edition org, the org must have API access, which enables DevOps Center to access data from the source control system. If you attempt to install DevOps Center in a Professional Edition org without API access, an installation error occurs. Contact your Account Executive to request the API add-on.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/images/icon_important.png)

Important Starting in April 2026, new downloads and installations of the DevOps Center managed package are no longer supported. If you previously installed it, you can continue using it and access it from the App Launcher. We recommend enabling and setting up Lifecycle Center, which provides agentic experience and enhanced workflows to streamline change and release management. See [Set up Next Generation DevOps Center](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_setup.htm&language=en_US).

Check out this video, which explains how to securely manage and release changes in Salesforce using sandboxes and DevOps Center.

Install the DevOps Center package in a supported org edition from the DevOps Center Setup page. You can install DevOps Center in the org that is the final release org in your pipeline, or in another org that’s unrelated to the orgs in the pipeline. After you install it, you connect DevOps Center to any environments that you use for development, testing, and final release.

As part of the configuration process, you add DevOps Center users in the org in which it’s installed. You can provide minimum access to the org by assigning users either the Identity Only or Salesforce Limited Access - Free license. Then you assign users to DevOps Center permission sets that determine what tasks they can perform in the DevOps Center app.

## Why Can’t I Install DevOps Center in a Sandbox?

DevOps Center is a managed package that is installed in an org that acts as a “hub” for the application. From within DevOps Center, you connect to your development orgs, pipeline environments, and release orgs. DevOps Center doesn’t interact with the existing data in the org, yet generates data in the form of custom object records for the custom objects delivered with the package.

We don’t provide the ability to install DevOps Center in sandboxes because:

- Sandbox refreshes result in the loss of DevOps Center projects and their associated records. All your DevOps Center data will be gone.
- It’s designed so that all team members log in to the same org to access DevOps Center. Cloning a sandbox would result in multiple instances of the managed package, which can lead to confusion and synchronization issues for teams expecting to be working against the same projects.
- Unlike some other packages, DevOps Center has no interaction with existing data or metadata in your org.

To evaluate DevOps Center, enable and install it in a Developer Edition org or a scratch org. However, remember that scratch orgs expire.

## What Source Control Repositories Can I Use with DevOps Center?

Although we’ve built a framework for DevOps Center to eventually integrate with multiple third-party source control systems, we now support these source control systems:

- GitHub.com Cloud-based plans, including GitHub Enterprise Cloud. Locally hosted versions of GitHub, including GitHub Enterprise Server, aren’t currently supported. See [Set Up DevOps Center for GitHub](https://help.salesforce.com/s/articleView?id=platform.devops_center_configure.htm&release=264.0.0&type=5 "To use GitHub with DevOps Center as your source control repository, some tasks are performed within GitHub, such as creating a repository and adding team members. And some tasks are performed in DevOps Center, such as setting up the associated DevOps Center project, adding development and pipeline environments, configuring your pipeline, and creating and assigning work items to team members.") to get started.
- Bitbucket Cloud (beta). See [Set Up DevOps Center for Bitbucket](https://help.salesforce.com/s/articleView?id=platform.devops_center_configure_bitbucket.htm&release=264.0.0&type=5 "Set up DevOps Center to use a Bitbucket source control repository. Currently, we support only Bitbucket Cloud.") to get started.

## Provide General Feedback

To provide general feedback, request product enhancements, start discussions with other DevOps Center users or the product team, and share recommended practices, use the [DevOps Center Trailblazer group](https://trailhead.salesforce.com/en/trailblazer-community/groups/0F94S000000Guyg).

- **[DevOps Center Releases](https://help.salesforce.com/s/articleView?id=platform.devops_center_releases.htm&release=264.0.0&type=5)**  
    Based on your feedback and our drive for innovation, the DevOps Center team releases new features, product enhancements, and bug fixes on a regular basis. If you want to know all the goodness included in each package version, you’ve come to the right place.
- **[Migrate to Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_next_gen_migration_overview.htm&release=264.0.0&type=5)**  
    Migrate to Lifecycle Center (formerly Next Generation DevOps Center), which is built into the platform and provides an agentic experience and enhanced workflows for managing and releasing changes.
- **[Enable and Install DevOps Center in the Org](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup_install.htm&release=264.0.0&type=5)**  
    Enable DevOps Center to provide the permissions needed to install the DevOps Center package in the org. You can install DevOps Center in the org that is the final release org in your pipeline, or in another org that is unrelated to the orgs in the pipeline.
- **[Upgrade to the Latest DevOps Center Version](https://help.salesforce.com/s/articleView?id=platform.devops_center_upgrade_package.htm&release=264.0.0&type=5)**  
    In most cases, you don’t have to do anything to upgrade to the latest version of the DevOps Center. When we release a new package version, we update your org automatically.
- **[Set Up DevOps Center for GitHub](https://help.salesforce.com/s/articleView?id=platform.devops_center_configure.htm&release=264.0.0&type=5)**  
    To use GitHub with DevOps Center as your source control repository, some tasks are performed within GitHub, such as creating a repository and adding team members. And some tasks are performed in DevOps Center, such as setting up the associated DevOps Center project, adding development and pipeline environments, configuring your pipeline, and creating and assigning work items to team members.
- **[Set Up DevOps Center for Bitbucket (Beta)](https://help.salesforce.com/s/articleView?id=platform.devops_center_configure_bitbucket.htm&release=264.0.0&type=5)**  
    Set up DevOps Center to use a Bitbucket source control repository. Currently, we support only Bitbucket Cloud.
- **[Manage DevOps Center Projects](https://help.salesforce.com/s/articleView?id=platform.devops_center_project_manage.htm&release=264.0.0&type=5)**  
    Your team’s central arena for work in DevOps Center is the project. The purpose of a project is to help you and your team manage changes being developed for a particular application.
- **[Complete Optional Setup Tasks](https://help.salesforce.com/s/articleView?id=platform.devops_center_configure_optional_tasks.htm&release=264.0.0&type=5)**  
    Complete these optional setup tasks, as needed.
- **[Environment Management Options](https://help.salesforce.com/s/articleView?id=platform.devops_center_env_management_options.htm&release=264.0.0&type=5)**  
    You have several options to manage your environments from the environment’s menu in the Pipeline Environments tab. Which menu options are available is determined by the environment type and whether the pipeline is activated.
- **[Plan Your Pipeline](https://help.salesforce.com/s/articleView?id=platform.devops_center_pipeline_plan.htm&release=264.0.0&type=5)**  
    A pipeline defines the sequence of stages that work items progress as they go through the release lifecycle from development through to production (or some other final release stage).
- **[Create and Assign Project Work Items](https://help.salesforce.com/s/articleView?id=platform.devops_center_team_members_assign_work_items.htm&release=264.0.0&type=5)**  
    Create work items so that when your team members open DevOps Center for the first time, project work is already identified and assigned to them.
- **[Build an Extension Package for DevOps Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_partners_extension_packages.htm&release=264.0.0&type=5)**  
    Salesforce partners and ISVs can use scratch orgs as their dev environments when building managed second-generation (2GP) extension packages that expand the functionality of DevOps Center. An extension is any package, component, or set of components that adds to the functionality of a managed package. An extension requires that the base managed package is installed in the org.
- **[Uninstall DevOps Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_uninstall.htm&release=264.0.0&type=5)**  
    You can uninstall DevOps Center, if necessary. If you plan to reinstall DevOps Center, don't delete the DevOps Center auth providers. However, if you deleted the auth providers, you can recreate them by re-enabling the DevOps Center preference in Setup.
- **[Troubleshoot DevOps Center Configuration](https://help.salesforce.com/s/articleView?id=platform.devops_center_troubleshooting_setup.htm&release=264.0.0&type=5)**  
    Here are some tips if you encounter issues when installing or configuring DevOps Center.

#### See Also

- [Migrate to Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_next_gen_migration_overview.htm&release=264.0.0&type=5 "Migrate to Lifecycle Center (formerly Next Generation DevOps Center), which is built into the platform and provides an agentic experience and enhanced workflows for managing and releasing changes.")
- [_Salesforce Help_: Manage and Release Changes Easily and Collaboratively with DevOps Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_overview.htm&type=5&language=en_US)
- [_DevOps Center Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.devops_center_dev.meta/devops_center_dev/devops_center_dev_overview.htm)
- [Uninstall DevOps Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_uninstall.htm&release=264.0.0&type=5 "You can uninstall DevOps Center, if necessary. If you plan to reinstall DevOps Center, don't delete the DevOps Center auth providers. However, if you deleted the auth providers, you can recreate them by re-enabling the DevOps Center preference in Setup.")
- [_Trailhead_: Git and GitHub Basics](https://trailhead.salesforce.com/content/learn/modules/git-and-git-hub-basics)