---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de8b7ea8db4ae8fed2bbf17ce88e6d768a056d1243a401c144321ecb047a465d
title: Connect Organizations for Deployment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/deploy_connection_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.deploy_connection_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b3c8b00f1d143d032e3ffccc94553569a759612b6ad44504912b7fd0b0eb386
description: Deploy connections for change sets and authorize a deployment connection.
products:
  - Salesforce Platform
release: "264"
---
# Connect Organizations for Deployment

Deploy connections for change sets and authorize a deployment connection.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19395e73">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19395e73 ">To edit deployment connections: </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19395e73 ">
            <p>Deploy Change Sets </p>
            <p style="margin-bottom:0;">AND</p>
            <p style="margin-bottom:0;"> Modify Metadata Through Metadata API Functions</p>
          </td>

        </tr>
      </tbody>
    </table>

- **[Deployment Connections for Change Sets](https://help.salesforce.com/s/articleView?id=platform.changesets_about_connection.htm&release=264.0.0&type=5)**  
    A deployment connection is required between two Salesforce orgs to send change sets from one org to another. You can’t create deployment connections between arbitrary orgs. Instead, you create connections between all orgs affiliated with a production org. For example, if you have a production org and two sandboxes, a deployment connection is created between production and each sandbox. Also, a deployment connection is created between the two sandboxes.
- **[Authorize a Deployment Connection](https://help.salesforce.com/s/articleView?id=platform.t_changesets_deployment_connection.htm&release=264.0.0&type=5)**  
    Authorize inbound changes so that another Salesforce org can send change sets to the org you are logged into.
- **[View Available Deployment Connections](https://help.salesforce.com/s/articleView?id=platform.changesets_admin_connections_view.htm&release=264.0.0&type=5)**  
    A deployment connection enables customizations to be copied from one Salesforce org to another. The deployment connections list shows which orgs are authorized to upload changes to this org, and which orgs allow this org to upload changes to them.
- **[View Details of a Deployment Connection](https://help.salesforce.com/s/articleView?id=platform.changesets_admin_connection_details.htm&release=264.0.0&type=5)**  
    A deployment connection enables customizations to be copied from one Salesforce org to another. The deployment connections list shows which orgs are authorized to upload changes to this org, and which orgs allow this org to upload changes to them.