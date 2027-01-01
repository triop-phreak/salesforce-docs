---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bafaf128973430a8c0871c654abb801c2ad95cb7dafd889d8890b2a786db70b1
title: Custom Metadata Types and Records Used in Multiplay Subscription Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_custom_metadata_types_and_records_used_in_mobilesubscription_management_71062.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_custom_metadata_types_and_records_used_in_mobilesubscription_management_71062.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eeb29f0037d66c0e3c588a91313bce29bddc66e4b7f1c8209ce3d394988f984e
description: In Multiplay Subscription Management, we use specific custom metadata types and records to do several different things. We use some of the custom metadata records to hold org-specific information such as profile IDs, the site URL, and so on. We use a different type of custom metadata to specify things like the actions listed in the Actions menu on the agent console and in the customer portal. We also use custom metadata to represent the product model so that it can be understood by the abstraction framework.
products:
  - Communications
release: "264"
---
# Custom Metadata Types and Records Used in Multiplay Subscription Management (Managed Package)

In Multiplay Subscription Management, we use specific custom metadata types and records to do several different things. We use some of the custom metadata records to hold org-specific information such as profile IDs, the site URL, and so on. We use a different type of custom metadata to specify things like the actions listed in the Actions menu on the agent console and in the customer portal. We also use custom metadata to represent the product model so that it can be understood by the abstraction framework.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

Here's the list of custom metadata types that are used by Multiplay Subscription Management:

- VPL Console Action
- VPL Metadata Config
- VPLAbstractionLayerSetup

Here are a few scenarios where custom metadata records can be modified to customize your org:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26948e75">
            <p style="margin-bottom:0;">Custom Metadata Type</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26948e81">
            <p style="margin-bottom:0;">Customization Scenarios</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Custom Metadata Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d26948e75 ">
            <p style="margin-bottom:0;">VPL Console Action</p>
          </td>

          <td data-label="Customization Scenarios" class="slds-cell-wrap" style="vertical-align:top;" headers="d26948e81 ">
            <ul>
              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_addmodifyor_remove_items_from_the_actions_menus_on_the_agentconsole_71445.htm&amp;release=264.0.0&amp;type=5" title="On the agent console, you can see an Actions menu in the customer's account section and another Actions menu in the subscriptions section. Launching a workflow from the account section allows you to select the subscription that you want to act on, while launching a workflow from the subscription section enables you to act on the relevant subscription directly.">Add, Modify, or Remove Items from the Actions Menus on the Agent Console</a>
                </p>
              </li>

              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_addmodifyor_remove_workflows_on_the_customer_portal_71553.htm&amp;release=264.0.0&amp;type=5" title="On the customer portal, workflows available to logged in subscribers are listed on the right. Clicking one of these workflows launches the associated OmniScript. The workflows listed here and the OmniScript launched by each workflow are determined by custom metadata records in your org.">Add, Modify, or Remove Workflows on the Customer Portal</a>
                </p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Custom Metadata Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d26948e75 ">
            <p style="margin-bottom:0;">VPL Metadata Config</p>
          </td>

          <td data-label="Customization Scenarios" class="slds-cell-wrap" style="vertical-align:top;" headers="d26948e81 ">
            <ul>
              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_create_agent_users_with_a_custom_profile_71644.htm&amp;release=264.0.0&amp;type=5" title="When you get started with Multiplay Subscription Management, the recommended default configuration sets you up to create agent users with the Service Agent profile. In your org, workflows are executed based on the permissions associated with that profile. However, depending on your business requirements, you might want to associate a different profile with the agent users in your org. Here's how you can do that.">Create Agent Users with a Custom Profile</a>
                </p>
              </li>

              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_enable_or_disable_the_demo_flag_71749.htm&amp;release=264.0.0&amp;type=5" title="In Multiplay Subscription Management the Demo_Flag custom metadata record is used to let you run certain workflows in demo mode. When you enable the demo flag, you can run the cash and voucher top-up workflows without connecting to a Matrixx instance. In this scenario, balances are displayed based on static, demo data.">Enable or Disable the Demo Flag</a>
                </p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Custom Metadata Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d26948e75 ">
            <p style="margin-bottom:0;">VPLAbstractionLayerSetup</p>
          </td>

          <td data-label="Customization Scenarios" class="slds-cell-wrap" style="vertical-align:top;" headers="d26948e81 ">
            <ul>
              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_add_an_attribute_on_an_existing_product_in_mobilesubscription_management_80946.htm&amp;release=264.0.0&amp;type=5" title="Consider a scenario where you want to use most of the existing product model as it is, but you need to add an attribute on one of the existing products. For example, let's say you want to add an attribute to the mobile services used in the Manage Features workflow.">Add an Attribute on an Existing Product in Multiplay Subscription Management (Managed Package)</a>
                </p>
              </li>

              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_modify_an_existing_product_attribute_in_mobilesubscription_management_80850.htm&amp;release=264.0.0&amp;type=5" title="Consider a scenario where you want to use most of the existing product model as it is, but you need to make a change in one of the product attributes. For example, let's say you want to change an attribute of the mobile services used in the Manage Features workflow.">Modify an Existing Product Attribute in Multiplay Subscription Management (Managed Package)</a>
                </p>
              </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

- **[VPL Console Action (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_vpl_console_action_71118.htm&release=264.0.0&type=5)**  
    This custom metadata type is used to manage the actions displayed in the **Actions** menu on the agent console and the subscriber workflows displayed in the customer portal. All the records in this custom metadata type have a similar set of fields. Here's how this custom metadata type is structured:
- **[VPL Metadata Config (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_vpl_metadata_config_71224.htm&release=264.0.0&type=5)**  
    This custom metadata type is used to manage various org settings specific to Multiplay Subscription Management. Here's how these records are used in Multiplay Subscription Management.
- **[VPLAbstractionLayerSetup (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_vplabstractionlayersetup_71438.htm&release=264.0.0&type=5)**  
    This custom metadata type is used to provide information about the product model to the abstraction framework. This custom metadata type is part of the managed package and can't be modified.