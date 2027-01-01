---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 256618ce3fc51fc829932c99357b397e18b31654e16b510e9e01d08d740f9864
title: Set Up Product Service Campaigns in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_product_service_campaign.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_product_service_campaign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca56497223fb1debd70036fb525e7684e6408cd39d1cc7af92b1a2dbe1e50d33
description: Product service campaigns let manufacturers service faulty products, recall products, upgrade eligible products, and manage product communications at scale. Service managers use actionable lists to identify affected assets, and service agents create work orders and return orders for them.
products:
  - Manufacturing
release: "264"
---
# Set Up Product Service Campaigns in Manufacturing Cloud

Product service campaigns let manufacturers service faulty products, recall products, upgrade eligible products, and manage product communications at scale. Service managers use actionable lists to identify affected assets, and service agents create work orders and return orders for them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Manufacturing Cloud and the IndustriesFieldServiceAddOn license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7713e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7713e72 ">To set up product service campaigns and actionable lists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7713e72 ">Actionable Segmentation, Data Pipelines Base User, and Query for Data Pipelines permission sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7713e72 ">To create product service campaigns and actionable lists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7713e72 ">Actionable Segmentation, Query for Data Pipelines, and Product Service Campaign permission sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7713e72 ">To create work orders and return orders for campaign items:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7713e72 ">Actionable Segmentation and Product Service Campaign permission sets</td>

          </tr>
        </tbody>
      </table>

**Use case:** A manufacturer finds a defect in a batch of valve actuators. The service manager creates a product service campaign, builds an actionable list of every installed asset from that batch, and service agents generate work orders to replace the actuators.

1. Review the product service campaign data model and permissions, and assign the permission sets.
    
    See [Product Service Campaign Data Model](https://help.salesforce.com/s/articleView?id=xcloud.aslm_psc_data_model.htm&type=5&language=en_US).
    
    See [Permissions for Product Service Campaign](https://help.salesforce.com/s/articleView?id=xcloud.aslm_psc_permission_sets.htm&type=5&language=en_US).
2. Turn on Asset Service Lifecycle Management.
    
    See [Enable Asset Service Lifecycle Management](https://help.salesforce.com/s/articleView?id=xcloud.aslm_psc_enable_aslm.htm&type=5&language=en_US).
3. Set up actionable lists so that service managers can identify the assets affected by a campaign, by using an actionable list definition or Data Cloud segments.
    
    See [Set Up Actionable Lists](https://help.salesforce.com/s/articleView?id=xcloud.aslm_psc_actionable_lists_setup.htm&type=5&language=en_US).
4. Customize the page layouts for product service campaign objects.
    
    See [Customize Page Layouts](https://help.salesforce.com/s/articleView?id=xcloud.aslm_psc_page_layout.htm&type=5&language=en_US).
5. (Optional) To manage campaign scope with group definitions, causal items, and preferred partners, review the permissions and features for product service campaign management.
    
    See [Permissions and Features for Product Service Campaign Management](https://help.salesforce.com/s/articleView?id=xcloud.aslm_psc_scope_perms_features.htm&type=5&language=en_US).

#### See Also

- [Set Up Asset Service Lifecycle Management in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_asset_service_lifecycle_management.htm&type=5&language=en_US)
- [Product Service Campaign](https://help.salesforce.com/s/articleView?id=xcloud.aslm_psc_parent.htm&type=5&language=en_US)
- [Product Service Campaign Workflow](https://help.salesforce.com/s/articleView?id=xcloud.aslm_psc_workflow.htm&type=5&language=en_US)
- [Create a Product Service Campaign](https://help.salesforce.com/s/articleView?id=xcloud.aslm_psc_create_psc.htm&type=5&language=en_US)