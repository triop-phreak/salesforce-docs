---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed513974d514ab2203e460822609603d02609d0b5d1328f063a2c2235ce013dd
title: View Available Deployment Connections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/changesets_admin_connections_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.changesets_admin_connections_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce8fc45f6b884c7aef36eb6b862f8a9b077c064bc40609ebf454c7cb724b122c
description: A deployment connection enables customizations to be copied from one Salesforce org to another. The deployment connections list shows which orgs are authorized to upload changes to this org, and which orgs allow this org to upload changes to them.
products:
  - Salesforce Platform
release: "264"
---
# View Available Deployment Connections

A deployment connection enables customizations to be copied from one Salesforce org to another. The deployment connections list shows which orgs are authorized to upload changes to this org, and which orgs allow this org to upload changes to them.

1. To view available connections, from Setup, enter Deployment in the Quick Find box.
2. Select **Deployment Settings**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:35.46099290780141%"> <col style="width:64.53900709219857%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Click <strong class="uicontrol">Edit</strong> next to the org that you want to allow or disallow change sets from.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Name</td><td class="slds-cell-wrap" style="vertical-align:top;">A list of orgs that have deployment connections to the org you are currently logged into. Click the name of an org to view more information about the connection.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Description</td><td class="slds-cell-wrap" style="vertical-align:top;">A brief description of the connected orgs.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Type</td><td class="slds-cell-wrap" style="vertical-align:top;">The type of org you are connected to. Possible values are Production, Full Copy Sandbox, Configuration Only Sandbox, and Developer Sandbox.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Upload Authorization Direction</td><td class="slds-cell-wrap" style="vertical-align:top;">The arrows show the direction in which uploads can occur. A broken line means that no change sets are authorized in either direction. To authorize the connected org to send you inbound change sets, edit the deployment connection for this org. If you want to send outbound change sets to a connected org, the administrator for that org must edit the connection for that org.</td></tr></tbody></table>

#### See Also

- [Authorize a Deployment Connection](https://help.salesforce.com/s/articleView?id=platform.t_changesets_deployment_connection.htm&release=264.0.0&type=5 "Authorize inbound changes so that another Salesforce org can send change sets to the org you are logged into.")
- [View Details of a Deployment Connection](https://help.salesforce.com/s/articleView?id=platform.changesets_admin_connection_details.htm&release=264.0.0&type=5 "A deployment connection enables customizations to be copied from one Salesforce org to another. The deployment connections list shows which orgs are authorized to upload changes to this org, and which orgs allow this org to upload changes to them.")
- [Deployment Connections for Change Sets](https://help.salesforce.com/s/articleView?id=platform.changesets_about_connection.htm&release=264.0.0&type=5 "A deployment connection is required between two Salesforce orgs to send change sets from one org to another. You can’t create deployment connections between arbitrary orgs. Instead, you create connections between all orgs affiliated with a production org. For example, if you have a production org and two sandboxes, a deployment connection is created between production and each sandbox. Also, a deployment connection is created between the two sandboxes.")