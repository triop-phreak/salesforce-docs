---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 144d1a15322ff8c8d0dde7e8c499771e5d002edb66d749064ebcf5c252d8f557
title: Inbound Change Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/changesets_about_inbound.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.changesets_about_inbound.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e34b54336a8e3377529c10ac8be23d886c2b0b8585c79afd02fdde9c783e43ec
description: An inbound change set is a change set that has been sent from another Salesforce org to the org you are logged in to. A change set must be deployed for the changes to take effect. You can deploy the contents of an inbound change set as a whole but not on a component-by-component basis.
products:
  - Salesforce Platform
release: "264"
---
# Inbound Change Sets

An inbound change set is a change set that has been sent from another Salesforce org to the org you are logged in to. A change set must be deployed for the changes to take effect. You can deploy the contents of an inbound change set as a whole but not on a component-by-component basis.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6121e42">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6121e42 ">To deploy inbound change sets:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6121e42 ">Deploy Change Sets AND Modify Metadata Through Metadata API Functions </td>

        </tr>
      </tbody>
    </table>

Watch a Demo: [![Watch Video Demo](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/resources-global/_corporate/images/play_btn.png) Release Management: Deploying Changes Using Change Sets (Salesforce Classic)](https://salesforce.vidyard.com/watch/yuOAaYF_-vtWigiqXxndVQ)

- **[View Inbound Change Sets](https://help.salesforce.com/s/articleView?id=platform.changesets_inbound_view_list.htm&release=264.0.0&type=5)**  
    The Inbound Change Sets page lists change sets awaiting deployment, as well as the history of deployed change sets.
- **[Viewing Change Set Details](https://help.salesforce.com/s/articleView?id=platform.changesets_inbound_view_detail.htm&release=264.0.0&type=5)**  
    The Change Sets detail page lists information about a particular change set.
- **[Validate a Change Set](https://help.salesforce.com/s/articleView?id=platform.changesets_inbound_test_deploy.htm&release=264.0.0&type=5)**  
    You can validate a change set without deploying changes. By validating you can view the success or failure messages you receive with an actual deploy.
- **[Deploy a Change Set](https://help.salesforce.com/s/articleView?id=platform.changesets_inbound_deploy.htm&release=264.0.0&type=5)**  
    You can deploy the contents of an inbound change set as a whole but not on a component-by-component basis.
- **[Monitor Deployments of Change Sets](https://help.salesforce.com/s/articleView?id=platform.changesets_monitor_deployment.htm&release=264.0.0&type=5)**  
    Track the status of deployments that are in progress in the Deployment Status page.
- **[When Change Sets Become Unavailable](https://help.salesforce.com/s/articleView?id=platform.changesets_inbound_view_unavailable.htm&release=264.0.0&type=5)**  
    A change set deployed from a source sandbox that you recently deleted or refreshed can temporarily appear available for deployment in the target org.

#### See Also

- [Change Sets](https://help.salesforce.com/s/articleView?id=platform.changesets.htm&release=264.0.0&type=5 "Use change sets to send customizations from one Salesforce org to another. For example, you can create and test a new object in a sandbox org, then send it to your production org using a change set. Change sets can contain only modifications you can make through the Setup menu. For example, you can’t use a change set to upload a list of contact records. Change sets contain information about the org. They don’t contain data, such as records.")