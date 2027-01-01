---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34a66b5aac17dd1e43bc52da965a3cc58027b7cf06b311824c3adad996465a20
title: View Details of a Deployment Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/changesets_admin_connection_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.changesets_admin_connection_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8abb4b7ce9fce0266a1c672b76fd41e19e40d84b7ccfaec56fab950d87ba829a
description: A deployment connection enables customizations to be copied from one Salesforce org to another. The deployment connections list shows which orgs are authorized to upload changes to this org, and which orgs allow this org to upload changes to them.
products:
  - Salesforce Platform
release: "264"
---
# View Details of a Deployment Connection

A deployment connection enables customizations to be copied from one Salesforce org to another. The deployment connections list shows which orgs are authorized to upload changes to this org, and which orgs allow this org to upload changes to them.

1. From Setup, enter Deployment in the Quick Find box, then select **Deployment Settings**.
2. Click the name of the org you want to view.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:27.932960893854748%"> <col style="width:72.06703910614524%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Name</td><td class="slds-cell-wrap" style="vertical-align:top;">The name of the selected org. This is not the org you are logged into.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Description</td><td class="slds-cell-wrap" style="vertical-align:top;">A brief description of the org.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Type</td><td class="slds-cell-wrap" style="vertical-align:top;">The type of org you are connected to. Possible values are Production, Full, Partial Copy, Developer Pro, and Developer.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Allow Inbound Changes</td><td class="slds-cell-wrap" style="vertical-align:top;">If selected, the named org can send change sets to the org you are currently logged into. This is a read-only field and can only be modified by selecting Allow Inbound Changes in the target org.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Accepts Outbound Changes</td><td class="slds-cell-wrap" style="vertical-align:top;">If selected, the named org allows change sets to be sent to it from the org you are currently logged into.</td></tr></tbody></table>

#### See Also

- [Authorize a Deployment Connection](https://help.salesforce.com/s/articleView?id=platform.t_changesets_deployment_connection.htm&release=264.0.0&type=5 "Authorize inbound changes so that another Salesforce org can send change sets to the org you are logged into.")
- [View Available Deployment Connections](https://help.salesforce.com/s/articleView?id=platform.changesets_admin_connections_view.htm&release=264.0.0&type=5 "A deployment connection enables customizations to be copied from one Salesforce org to another. The deployment connections list shows which orgs are authorized to upload changes to this org, and which orgs allow this org to upload changes to them.")
- [Deployment Connections for Change Sets](https://help.salesforce.com/s/articleView?id=platform.changesets_about_connection.htm&release=264.0.0&type=5 "A deployment connection is required between two Salesforce orgs to send change sets from one org to another. You can’t create deployment connections between arbitrary orgs. Instead, you create connections between all orgs affiliated with a production org. For example, if you have a production org and two sandboxes, a deployment connection is created between production and each sandbox. Also, a deployment connection is created between the two sandboxes.")