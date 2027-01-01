---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b88583a4b691f850845ddd83266db5e16d0f0befed1030cfcb07f1386d020237
title: Reconnect DX Inspector to Lifecycle Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_managed_package_to_next_gen.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_managed_package_to_next_gen.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e406c5996a6c36137ffb7f285d2c40ea541c3a72e9b7a69101097492355bcb4e
description: If your team recently migrated from DevOps Center (Managed Package) to Lifecycle Center, remove your existing DX Inspector connection and reconnect to Lifecycle Center so that your commits go to the right project.
products:
  - Salesforce Platform
release: "264"
---
# Reconnect DX Inspector to Lifecycle Center

If your team recently migrated from DevOps Center (Managed Package) to Lifecycle Center, remove your existing DX Inspector connection and reconnect to Lifecycle Center so that your commits go to the right project.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren’t part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26462e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26462e92 ">To reconnect DX Inspector:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26462e92 ">Customize Application in your development org</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26462e92 ">To reconnect DX Inspector:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26462e92 ">Lifecycle Center User in Lifecycle Center Hub org</td>

          </tr>
        </tbody>
      </table>

Before you reconnect, confirm that Lifecycle Center is accessible from the App Launcher and that your admin migrated your team's projects. See [Access Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_enable_for_users.htm&release=264.0.0&type=5 "Lifecycle Center is enabled by default in your Salesforce org, so you don't have to turn it on. You can open it directly from the App Launcher. The first time you open it, accept the DX Tools terms and conditions.") and [Migrate to Next Generation Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_migrate_managed_package.htm&release=264.0.0&type=5 "Move selected DevOps Center (Managed Package) projects to Lifecycle Center.").

Your team migrates DevOps Center (Managed Package) projects to Lifecycle Center with the migration tool. See [Migrate to Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_migrate_managed_package.htm&release=264.0.0&type=5 "Move selected DevOps Center (Managed Package) projects to Lifecycle Center."). After migration, DX Inspector in your development environment can still point to the managed package. Remove that connection and reconnect to Lifecycle Center so that your work items and commits go to the migrated project.

1. Log in to your sandbox, scratch org, or Developer Edition org.
2. Click ![DX Inspector icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/dx_inspector_icon.png) on DX Inspector to open the DX Inspector panel.
3. From the DX Inspector panel, open the **Change Management** tab.
4. Click the down arrow icon and select **Remove Lifecycle Center Connection**.
    
    ![Option in the Change Management page to remove Lifecycle Center connection.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/next_gen_switch_to_core.png)
5. From the banner, click **Sign in to Lifecycle Center**.
6. In the window, enter your Lifecycle Center credentials.
    
    DX Inspector connects to Lifecycle Center. Your commits and work items now go to the migrated project.

#### See Also

- [Access Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_enable_for_users.htm&release=264.0.0&type=5 "Lifecycle Center is enabled by default in your Salesforce org, so you don't have to turn it on. You can open it directly from the App Launcher. The first time you open it, accept the DX Tools terms and conditions.")
- [DX Inspector](https://help.salesforce.com/s/articleView?id=platform.devops_center_dx_inspector.htm&release=264.0.0&type=5 "Connect your development environment directly to your Lifecycle Center project to manage work items and track changes without leaving your org.")