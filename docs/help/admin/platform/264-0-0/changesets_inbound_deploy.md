---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f32d16d45f8c2bde660565ffbea2d1ccbe9a5987b9686e92b6ba278c28e1bf1
title: Deploy a Change Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/changesets_inbound_deploy.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.changesets_inbound_deploy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b9466ff9ba9641813cce27a3d70af63a4cce2a1a77595d8ca5b77f1d9ca45db
description: You can deploy the contents of an inbound change set as a whole but not on a component-by-component basis.
products:
  - Salesforce Platform
release: "264"
---
# Deploy a Change Set

You can deploy the contents of an inbound change set as a whole but not on a component-by-component basis.

1. From Setup, enter Inbound Change Sets in the Quick Find box, then select **Inbound Change Sets**.
2. Click **Deploy** next to the change set you want to deploy.
    
    If you prefer to review the change set before deploying it, first click the name of the change set to view its detail page. When ready, click **Deploy**.
    
    If the change set has been deleted from its source org, the **Deploy** link isn’t available. If a deployment of the change set is already in progress, the **Deploy** link isn’t available until after the deployment completes.

Alternatively, you can perform a quick deployment to shorten your deployment time to production. Change sets that have been successfully validated can sometimes qualify for a quick deployment. For more information, see [Quick Deployments](https://help.salesforce.com/s/articleView?id=platform.deploy_monitoring.htm&release=264.0.0&type=5).

To prevent a deployment from failing when components are referenced by Apex jobs, in the Deployment Settings page, click **Allow deployments of components when corresponding Apex jobs are pending or in progress**, and then click **Save**. This option lets you deploy components that are referenced by Apex jobs—including scheduled jobs, batch jobs, and future methods— that are pending or in progress. This option applies to change sets and deployments that are started through the Metadata API.

A change set is deployed in a single transaction. If the deployment is unable to complete for any reason, the entire transaction is rolled back. After a deployment completes successfully, all changes are committed to your org and the deployment can’t be rolled back.

The Lightning Platform requires that at least 75% of your code is covered by unit tests before you can deploy it to a production org. Ideally, strive for 100% coverage. The code coverage restriction isn’t enforced for sandbox or Developer Edition orgs.

- Enabling this option can sometimes cause Apex jobs to fail due to unsupported changes.
- This option doesn’t affect editing and saving Apex code in the Salesforce user interface (in Setup or the Developer Console). These operations fail when there are active jobs associated with the Apex class.

#### See Also

- [View Inbound Change Sets](https://help.salesforce.com/s/articleView?id=platform.changesets_inbound_view_list.htm&release=264.0.0&type=5 "The Inbound Change Sets page lists change sets awaiting deployment, as well as the history of deployed change sets.")
- [Viewing Change Set Details](https://help.salesforce.com/s/articleView?id=platform.changesets_inbound_view_detail.htm&release=264.0.0&type=5 "The Change Sets detail page lists information about a particular change set.")
- [When Change Sets Become Unavailable](https://help.salesforce.com/s/articleView?id=platform.changesets_inbound_view_unavailable.htm&release=264.0.0&type=5 "A change set deployed from a source sandbox that you recently deleted or refreshed can temporarily appear available for deployment in the target org.")
- [Special Behavior in Deployments](https://help.salesforce.com/s/articleView?id=platform.deploy_special_behavior.htm&release=264.0.0&type=5 "Use the information here to determine what to include in your deployment and how the changes appear in the destination.")
- [Monitor Deployments of Change Sets](https://help.salesforce.com/s/articleView?id=platform.changesets_monitor_deployment.htm&release=264.0.0&type=5 "Track the status of deployments that are in progress in the Deployment Status page.")