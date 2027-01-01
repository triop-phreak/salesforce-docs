---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90fe67ffc4e1f9260c352a9979a2b1f5a29d0d26f26daf7f26ecbffa5612eff1
title: Authorize a Deployment Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/t_changesets_deployment_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.t_changesets_deployment_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aafebe4d9b665c8bd316e14b51b1274eb7b97904487c57e7603bac0226e3c515
description: Authorize inbound changes so that another Salesforce org can send change sets to the org you are logged into.
products:
  - Salesforce Platform
release: "264"
---
# Authorize a Deployment Connection

Authorize inbound changes so that another Salesforce org can send change sets to the org you are logged into.

1. From Setup, enter Deployment in the Quick Find box, then select **Deployment Settings**, and then click **Continue**.
2. Click **Edit** next to the org you want to authorize.
3. Select **Allow Inbound Changes**.
4. Click **Save**.

#### See Also

- [View Available Deployment Connections](https://help.salesforce.com/s/articleView?id=platform.changesets_admin_connections_view.htm&release=264.0.0&type=5 "A deployment connection enables customizations to be copied from one Salesforce org to another. The deployment connections list shows which orgs are authorized to upload changes to this org, and which orgs allow this org to upload changes to them.")
- [View Details of a Deployment Connection](https://help.salesforce.com/s/articleView?id=platform.changesets_admin_connection_details.htm&release=264.0.0&type=5 "A deployment connection enables customizations to be copied from one Salesforce org to another. The deployment connections list shows which orgs are authorized to upload changes to this org, and which orgs allow this org to upload changes to them.")
- [Deployment Connections for Change Sets](https://help.salesforce.com/s/articleView?id=platform.changesets_about_connection.htm&release=264.0.0&type=5 "A deployment connection is required between two Salesforce orgs to send change sets from one org to another. You can’t create deployment connections between arbitrary orgs. Instead, you create connections between all orgs affiliated with a production org. For example, if you have a production org and two sandboxes, a deployment connection is created between production and each sandbox. Also, a deployment connection is created between the two sandboxes.")