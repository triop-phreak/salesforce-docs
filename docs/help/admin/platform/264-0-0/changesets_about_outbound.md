---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9e8c8e738b920efddd4e13084571633b4b71afd395ba50424d99398b85f55e4
title: Outbound Change Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/changesets_about_outbound.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.changesets_about_outbound.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96c02794b77e869b37cb9b85345be76e7bee526383d739ae3f144a070db7ec27
description: An outbound change set is a change set created in the Salesforce org in which you are logged in and that you want to send to another org. You typically use an outbound change set for customizations created and tested in a sandbox and that are then sent to a production org.
products:
  - Salesforce Platform
release: "264"
---
# Outbound Change Sets

An outbound change set is a change set created in the Salesforce org in which you are logged in and that you want to send to another org. You typically use an outbound change set for customizations created and tested in a sandbox and that are then sent to a production org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8535e41">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8535e41 ">To create, edit, or upload outbound change sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8535e41 ">Create and Upload Change Sets</td>

          </tr>
        </tbody>
      </table>

Watch a Demo: [![Watch Video Demo](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/resources-global/_corporate/images/play_btn.png) Release Management: Deploying Changes Using Change Sets (Salesforce Classic)](https://salesforce.vidyard.com/watch/yuOAaYF_-vtWigiqXxndVQ)

A change set can have up to 10,000 files with a total file size of 400 MB. Change set components are represented as metadata XML files. Make sure that your change set doesn’t exceed approximately 5,000 components.

Sending an outbound change set to another org doesn’t guarantee that the changes are implemented in that org. The change set must be deployed by the target org before the changes can take effect. To help ensure a smooth deployment, review information about permission sets and profile settings in change sets.

After you upload a change set, its status becomes closed, and you can’t make changes to its components. Also, the components in a closed change set don’t get refreshed. To redeploy the same set of components, clone the change set. The cloned change set includes the latest changes to its components source. You can add and remove components in the cloned change set. Cloning change sets is helpful during the iterative phases of a project.

- **[Select Components for an Outbound Change Set](https://help.salesforce.com/s/articleView?id=platform.changesets_outbound_components_select.htm&release=264.0.0&type=5)**  
    You typically use an outbound change set for customizations created and tested in a sandbox and that are then sent to a production org.
- **[View and Add Dependent Components to a Change Set](https://help.salesforce.com/s/articleView?id=platform.changesets_outbound_dependencies.htm&release=264.0.0&type=5)**  
    A dependency is a relationship where one or more components must exist for another component to exist. Add dependent components to a change set, unless the dependent components exist in every org where this change set is deployed.
- **[Upload an Outbound Change Set](https://help.salesforce.com/s/articleView?id=platform.changesets_outbound_init_deploy.htm&release=264.0.0&type=5)**  
    When you've assembled the components in a change set, you can upload it to another Salesforce org. After you upload a change set, you can't edit it or recall it.
- **[Create an Outbound Change Set](https://help.salesforce.com/s/articleView?id=platform.t_changesets_outbound.htm&release=264.0.0&type=5)**  
    An outbound change set is a change you send from the Salesforce org you are logged into to another org.
- **[Clone an Outbound Change Set](https://help.salesforce.com/s/articleView?id=platform.t_changesets_clone.htm&release=264.0.0&type=5)**  
    You can create a copy of an existing change set by cloning it.
- **[Delete an Outbound Change Set](https://help.salesforce.com/s/articleView?id=platform.t_changesets_delete.htm&release=264.0.0&type=5)**  
    You can locate outbound via the Quick Find box.
- **[Outbound Change Set Validation Errors](https://help.salesforce.com/s/articleView?id=platform.changesets_outbound_version_errors.htm&release=264.0.0&type=5)**  
    If you receive an error about cross-version validation, the org used to create the outbound change set is running on a different version than the destination org.
- **[Upload Change Sets During Staggered Salesforce Service Upgrades](https://help.salesforce.com/s/articleView?id=platform.changesets_outbound_server_upgrade.htm&release=264.0.0&type=5)**  
    During Salesforce service upgrades, production and sandbox environments don't always run the same version of the platform because the upgrades are staggered. Some components may have new functionality that prevents you from deploying that type of component. You can deploy such components after the production org runs the same version as sandbox.

#### See Also

- [Permission Sets and Profile Settings in Change Sets](https://help.salesforce.com/s/articleView?id=platform.changesets_perm_sets_profiles.htm&release=264.0.0&type=5 "Developers can use permission sets or profile settings to specify permissions and other access settings in a change set. When deciding whether to use permission sets, profile settings, or a combination of both, consider the similarities and differences.")
- [Inbound Change Sets](https://help.salesforce.com/s/articleView?id=platform.changesets_about_inbound.htm&release=264.0.0&type=5 "An inbound change set is a change set that has been sent from another Salesforce org to the org you are logged in to. A change set must be deployed for the changes to take effect. You can deploy the contents of an inbound change set as a whole but not on a component-by-component basis.")
- [Change Sets](https://help.salesforce.com/s/articleView?id=platform.changesets.htm&release=264.0.0&type=5 "Use change sets to send customizations from one Salesforce org to another. For example, you can create and test a new object in a sandbox org, then send it to your production org using a change set. Change sets can contain only modifications you can make through the Setup menu. For example, you can’t use a change set to upload a list of contact records. Change sets contain information about the org. They don’t contain data, such as records.")