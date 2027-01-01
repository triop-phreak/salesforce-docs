---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f63ca1694258aecbcf1638361e0160bb2ce7aa8b3daddc71295c60f747b1eff4
title: Create a Lifecycle Center Project
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_create_project.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_create_project.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b361953ef67b2a4e1d45ce5f4aba27a3cada455a9c7da318ed3932f611cdc0a
description: Create a project to serve as the central workspace for your team’s change management collaboration.
products:
  - Salesforce Platform
release: "264"
---
# Create a Lifecycle Center Project

Create a project to serve as the central workspace for your team’s change management collaboration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not Available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren’t part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5818e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5818e92 ">To create a project: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5818e92 ">Lifecycle Center Admin</td>

          </tr>
        </tbody>
      </table>

A Lifecycle Center project is the primary workspace where your team collaborates to manage changes for an app or customization. Each project is associated with a single pipeline.

1. From the Projects tab, click **New**.
    
    ![Window to create a project.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/next_gen_create_project.png)
2. Enter a unique name and a description to identify the purpose of the project.
3. Select a pipeline to associate with this project.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)
    
    Note If you haven’t created and activated a pipeline yet, you can do so later. See [Build Your Pipeline](https://help.salesforce.com/s/articleView?id=platform.devops_center_build_pipeline.htm&release=264.0.0&type=5 "Define the sequence of stages for your release lifecycle by building a pipeline in Lifecycle Center.").
4. Save your project.

#### See Also

- [_Install and Configure DevOps Center_: Manage DevOps Center Projects](https://help.salesforce.com/s/articleView?id=platform.devops_center_project_manage.htm&language=en_US)