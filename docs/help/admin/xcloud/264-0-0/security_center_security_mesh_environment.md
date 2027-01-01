---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cada26f5436da600cab31e6aa6764c0f464a9e364be6464e78d37d5e1411b12
title: Set Up the Security Mesh Environment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_security_mesh_environment.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_security_mesh_environment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2fcbc07853a1a50c9e03fa3ae8ea81dbec57e19fa3353d2366d9cfb5944b5d1
description: Select the data space and workspace that store your Security Mesh data and analytical assets. This process creates the infrastructure for your security visualizations. Complete this one-time task the first time that you access Security Mesh.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Set Up the Security Mesh Environment

Select the data space and workspace that store your Security Mesh data and analytical assets. This process creates the infrastructure for your security visualizations. Complete this one-time task the first time that you access Security Mesh.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Security Center license and Data 360</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d83006e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83006e74 ">To view Security Center pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83006e74 ">View Security Center Pages</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83006e74 ">To create and edit security policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83006e74 ">Manage Security Center</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83006e74 ">To access Data 360 data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83006e74 ">Access Data 360 Setup Menu</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83006e74 ">To access Event Monitoring data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83006e74 ">View Event Log Files</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, open the Security Center app, select the **Configuration** tab, and then select **Security Mesh** in the left navigation.
2. Select **Set Up Environment**. The Configure environment dialog opens.
3. Select a **Data Space** from the list, or click **New Data Space** and follow the prompts.
4. Click **Next**.
5. Select a daily time to apply updates to your environment. To minimize disruptions, choose a time outside of normal business hours.
6. Save your changes. The Configuration page appears.