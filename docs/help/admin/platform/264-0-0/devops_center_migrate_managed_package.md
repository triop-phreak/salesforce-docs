---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 006ead0b34a987a840a2db3464bfb16bfaa95dcf7c602620d51d6067c7250323
title: Migrate to Lifecycle Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_migrate_managed_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_migrate_managed_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efa6d0fbeb0e3491219ff0bb00a3b1332a08a991b083189c11e816a6c5eaec10
description: Move selected DevOps Center (Managed Package) projects to Lifecycle Center.
products:
  - Salesforce Platform
release: "264"
---
# Migrate to Lifecycle Center

Move selected DevOps Center (Managed Package) projects to Lifecycle Center.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren't part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34296e90">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34296e90 ">To migrate DevOps Center (Managed Package) projects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34296e90 ">Lifecycle Center Admin</td>

          </tr>
        </tbody>
      </table>

Before you start migration, complete these tasks.

- Review migration best practices and limitations. See [DevOps Center Managed Package Migration](https://help.salesforce.com/s/articleView?id=platform.devops_center_managed_package_migration.htm&release=264.0.0&type=5 "Move your DevOps Center (Managed Package) projects into Lifecycle Center. Migration includes your projects, pipelines, environments, and eligible work items so your team can continue to release changes in the new experience.").
- Notify your team members about the migration. Ask them to promote, mark as Never, or close open work items before migration starts. Open work items refer to work items in In Progress, In Review, Ready to Promote, Approved, or Promoted status.
- Make sure that Lifecycle Center is accessible from the App Launcher.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note Lifecycle Center may appear as DevOps Center in Setup and the App Launcher. If you don't find Lifecycle Center, search for DevOps Center instead.

1. From Setup, in the Quick Find box, enter Lifecycle Center, and then select **Lifecycle Center**.
2. Turn on **Enable DevOps Center Migration** and accept the terms and conditions.
3. From the App Launcher, enter Lifecycle Center in the Search box and then select **Lifecycle Center (DevOps Center)**.
4. From the Lifecycle Center Home tab, select the Lifecycle Center Hub org for migration.
    
    ![Lifecycle Center migration card on the Home tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/devops_center_migration.png)
5. Click **Set Up Migration**.
6. Review the migration details, then click **Continue**.
7. Select the projects that you want to migrate, then click **Migrate**.
    
    Migration starts immediately and runs in the background.

#### See Also

- [Lifecycle Center Migration Errors](https://help.salesforce.com/s/articleView?id=platform.devops_center_troubleshoot_migration.htm&release=264.0.0&type=5 "Here are some tips if you encounter issues while migrating from DevOps Center (Managed Package) to Lifecycle Center.")
- [Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.next_generation_devops_center.htm&release=264.0.0&type=5 "Lifecycle Center (formerly next-generation DevOps Center) brings modern DevOps best practices to your team with an AI-powered, click-based user interface (UI). Built on the principles of DevOps Center (Managed Package), Lifecycle Center serves as a central development hub where your team can collaborate—with built-in governance that keeps coding agents and users safe and compliant.")

## Post-Migration Tasks

After migration completes, complete these tasks to finish the transition to Lifecycle Center.

1. Check the Activity History tab in Lifecycle Center to confirm the status for each migrated project.
    
    Verify that all expected projects appear in Lifecycle Center.
2. Reactivate your pipelines in Lifecycle Center.
    
    See [Build Your Pipeline](https://help.salesforce.com/s/articleView?id=platform.devops_center_build_pipeline.htm&release=264.0.0&type=5 "Define the sequence of stages for your release lifecycle by building a pipeline in Lifecycle Center.").
3. Log in to all pipeline stage environments to reauthenticate credentials.
4. Review placeholders for open work items.
    
    To continue your work, create work items in Lifecycle Center and commit your changes.
5. Turn off the DevOps Center (Managed Package) in Setup only after you migrate all required projects.
    
    If you're running a phased migration, wait until you move all projects to Lifecycle Center before turning off the managed package. This action makes sure that DX Inspector commits to Lifecycle Center.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_tip.png)
    
    Tip If DX Inspector still shows old managed package projects, reconnect DX Inspector to Lifecycle Center. See [Reconnect DX Inspector to Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_managed_package_to_next_gen.htm&release=264.0.0&type=5 "If your team recently migrated from DevOps Center (Managed Package) to Lifecycle Center, remove your existing DX Inspector connection and reconnect to Lifecycle Center so that your commits go to the right project.").