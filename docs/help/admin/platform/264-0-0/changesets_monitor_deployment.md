---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 065f635773d024e430eef8ba8a362dad25811e51d6da671a4d5742e77b51cf48
title: Monitor Deployments of Change Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/changesets_monitor_deployment.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.changesets_monitor_deployment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ede6afcde68ceea9717e403382baa93d4b6e59815d3e0fad1e231ce465daf50e
description: Track the status of deployments that are in progress in the Deployment Status page.
products:
  - Salesforce Platform
release: "264"
---
# Monitor Deployments of Change Sets

Track the status of deployments that are in progress in the Deployment Status page.

1. From Setup, enter **Deployment Status** in the Quick Find box.
2. Select **Deployment Status**
    
    The Deployment Status page also shows completed deployments.

Alternatively, you can check completed deployments on the Change Set Detail page. To access this page from Setup, enter Inbound Change Sets in the Quick Find box, select **Inbound Change Sets**, and then click the name of a deployed change set. Deployments for the change set are listed under the Deployment History section.

#### See Also

- [Deploy a Change Set](https://help.salesforce.com/s/articleView?id=platform.changesets_inbound_deploy.htm&release=264.0.0&type=5 "You can deploy the contents of an inbound change set as a whole but not on a component-by-component basis.")
- [Deployment Connections for Change Sets](https://help.salesforce.com/s/articleView?id=platform.changesets_about_connection.htm&release=264.0.0&type=5 "A deployment connection is required between two Salesforce orgs to send change sets from one org to another. You can’t create deployment connections between arbitrary orgs. Instead, you create connections between all orgs affiliated with a production org. For example, if you have a production org and two sandboxes, a deployment connection is created between production and each sandbox. Also, a deployment connection is created between the two sandboxes.")
- [Monitor Deployments](https://help.salesforce.com/s/articleView?id=platform.deploy_monitoring.htm&release=264.0.0&type=5 "You can monitor deployments that are in progress, check which deployments are waiting for execution, and view the results of completed deployments on the Deployment Status page.")