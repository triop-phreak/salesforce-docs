---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccf071f05e629a3f0493c6d1141e3ad5f635e500be45441a58e533518b93f337
title: Assign Lifecycle Center Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_assign_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_assign_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 114348e639c75ae21d177864bb0b838e6dd750d734c5ce20b82efde116dc643c
description: Grant team members access to Lifecycle Center features and workflows by assigning the appropriate permission sets.
products:
  - Salesforce Platform
release: "264"
---
# Assign Lifecycle Center Permission Sets

Grant team members access to Lifecycle Center features and workflows by assigning the appropriate permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not Available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren’t part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37894e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37894e92 ">To assign Lifecycle Center permission sets: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37894e92 ">Lifecycle Center Admin</td>

          </tr>
        </tbody>
      </table>

Assign permission sets to everyone working on your project. When planning assignments, determine who must change project-level settings (such as adding environments) and who only needs access to work items.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note Permission sets only add access. They can’t remove access that a user’s profile already grants.

Refer to this table to determine which permission sets to assign to your team members.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37894e132">Permission Set</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37894e135">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37894e138">Recommended Assignment</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d37894e132 ">Lifecycle Center User (previously, DevOps Center User)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37894e135 ">The base permission set. Provides data access and permissions to view pipelines and
              manage work items. Also allows viewing test suite group executions and test results, and
              running on-demand tests. This set doesn’t overlap with the Admin set. Admins need this
              permission set, too.</td>

            <td data-label="Recommended Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d37894e138 ">All Lifecycle Center users, including Lifecycle Center admins.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d37894e132 ">Lifecycle Center Admin (previously, DevOps Center Admin)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37894e135 ">Provides data access and permissions to set up projects, environments, and
              users.</td>

            <td data-label="Recommended Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d37894e138 ">Team managers, or project managers.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d37894e132 ">Lifecycle Center Deployment Manager (previously, DevOps Center Deployment
              Manager)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37894e135 ">Provides permissions to promote changes through the pipeline stages. Also allows
              viewing test suite group executions and test results, and running on-demand tests.</td>

            <td data-label="Recommended Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d37894e138 ">
              <p>Deployment managers and any team members authorized to promote changes. </p>
              <p style="margin-bottom:0;">Users with
                the System Administrator profile, Modify All Data permission, or create and edit access to
                the DevOps Pipeline Stage Promotion object (<span class="apiname">DevopsPipelnStgProm</span>) can
                promote work items without the Lifecycle Center Deployment Manager permission
                set.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d37894e132 ">Access Lifecycle Center Named Credentials (previously, Access DevOps Center Named
              Credentials)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37894e135 ">Provides access to the named credentials needed to authenticate to environments.
              Created and maintained automatically by Lifecycle Center.</td>

            <td data-label="Recommended Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d37894e138 ">All Lifecycle Center users</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d37894e132 ">Lifecycle Center Testing Manager (previously, DevOps Testing Manager)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37894e135 ">Provides read-write access to Lifecycle Center Testing objects. Allows configuring
              test providers, assigning test suites and quality gate rules to pipeline stages, and running
              test suites manually or through pipeline events.</td>

            <td data-label="Recommended Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d37894e138 ">Quality engineers or team managers responsible for configuring and managing Lifecycle
              Center Testing.</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Select the requires Lifecycle Center permission set.
3. Click **Manage Assignments**, and then click **Add Assignments**.
4. Select the checkboxes next to the names of the users that you want assigned to this permission set, and click **Assign**.
5. Click **Done**.

Repeat these steps to assign additional permission sets to users as needed. For example, a deployment manager needs both the Lifecycle Center User and Lifecycle Center Admin permission sets.