---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92ba3cdf9691f938b844fbf98298491a576c8f66405211a3bf6c489200f38a93
title: Set Up Work Order Estimation in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_work_order_estimation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_work_order_estimation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4805b22d728e315c414d6ec52675fd0b2da2a00ffaeec74ce2c9486e67495954
description: Streamline service planning and billing operations by generating comprehensive quotes for services on assets. Service agents and field service technicians can generate quotes for asset services that consider the work type, the products required to perform the work, and the assets' coverages and entitlements. After customers approve the quotes, service agents can easily generate work orders to track the services.
products:
  - Manufacturing
release: "264"
---
# Set Up Work Order Estimation in Manufacturing Cloud

Streamline service planning and billing operations by generating comprehensive quotes for services on assets. Service agents and field service technicians can generate quotes for asset services that consider the work type, the products required to perform the work, and the assets' coverages and entitlements. After customers approve the quotes, service agents can easily generate work orders to track the services.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Manufacturing Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27636e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27636e72 ">To set up Work Order Estimation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27636e72 ">DocGen Designer, Omnistudio Admin, Salesforce Pricing Admin, Salesforce Pricing Manager, and Salesforce Pricing Design Time User permission sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27636e72 ">To use Work Order Estimation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27636e72 ">Work Order Estimation, Field Service Standard, Field Service Agent, DocGen Runtime User, DocGen User, Omnistudio User, and Salesforce Pricing Run Time User permission sets</td>

          </tr>
        </tbody>
      </table>

1. Review the licenses that Work Order Estimation requires, such as Field Service and Service Contracts and Entitlements, and the optional ones, such as Omnistudio Document Generation and Salesforce Pricing.
    
    See [Licenses for Work Order Estimation](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_manage_licenses.htm&type=5&language=en_US).
2. Make sure that work types, products, price books, warranty terms, asset warranties, service contracts, and entitlements are set up.
    
    See [Understand Salesforce Field Service Configuration for Work Order Estimation](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_understand_field_service_configuration.htm&type=5&language=en_US).
3. Turn on Asset Service Lifecycle Management, Quotes Settings, and Field Service, and assign the permission sets.
    
    See [Enable Features and Assign Permissions](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_enable_features_assign_permissions.htm&type=5&language=en_US).
4. (Optional) To generate proposals, set up Omnistudio Document Generation.
    
    See [Set Up Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_set_up_omnistudio_document_generation_parent.htm&type=5&language=en_US).
5. (Optional) To apply coverage-based discounts and complex pricing, set up Salesforce Pricing.
    
    See [Set Up Salesforce Pricing](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_set_up_salesforce_pricing.htm&type=5&language=en_US).
6. Clone and activate the Work Order Estimation flow, and then add the action that launches it.
    
    See [Create and Activate Work Order Estimation Flow](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_clone_and_activate_work_order_estimation_flow.htm&type=5&language=en_US).
    
    See [Launch Work Order Estimation Flow](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_launch_work_order_estimation_flow_parent.htm&type=5&language=en_US).
7. (Optional) To let customers book an appointment from the estimate, integrate Book Service Appointment.
    
    See [Integrate Book Service Appointment](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_integrate_book_service_appointment_to_the_cloned_flow.htm&type=5&language=en_US).
    
    See [Set Up Book Service Appointment](https://help.salesforce.com/s/articleView?id=xcloud.aslm_bookservice_set_up_book_service_appointment_parent.htm&type=5&language=en_US).
8. (Optional) To let dealers and service partners create estimates, set up Work Order Estimation in your partner Experience Cloud site.
    
    See [Set Up Partner Community on Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=xcloud.aslm_setup_partner_community_on_experience_cloud_sites.htm&type=5&language=en_US).

#### See Also

- [Set Up Asset Service Lifecycle Management in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_asset_service_lifecycle_management.htm&type=5&language=en_US)
- [Work Order Estimation](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_parent.htm&type=5&language=en_US)
- [Work Order Estimation Workflow](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_flow.htm&type=5&language=en_US)
- [Customize Work Order Estimation](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_customization_setup.htm&type=5&language=en_US)