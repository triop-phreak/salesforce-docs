---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2a7bab94a41b03127f1138054fcc0d2ce7a94401f6e40bcd5f37dd46e5848bc
title: Set Up Cart Management and Order Fulfillment for Consumer Sales
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_cart_management_and_order_fulfillment_for_consumer_sales.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_cart_management_and_order_fulfillment_for_consumer_sales.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03327b912f8003f764f4635ec81f4be32b88b9401216240e9b10e154c678b90b
description: Consumer Sales in Revenue Cloud for Communications provides APIs to manage your business-to-consumer (B2C) sales journey. By deploying the API-first Cart-to-Asset experience, you enable a seamless digital journey for anonymous shoppers. An anonymous shopper with an integration user profile can easily find, configure, and purchase products. This task involves using a suite of Connect REST APIs, persistent cart functionality, and standard Salesforce objects to create a consistent, high-volume customer management experience that boosts acquisition and streamlines industry-specific sales workflows.
products:
  - Communications
release: "264"
---
# Set Up Cart Management and Order Fulfillment for Consumer Sales

Consumer Sales in Revenue Cloud for Communications provides APIs to manage your business-to-consumer (B2C) sales journey. By deploying the API-first Cart-to-Asset experience, you enable a seamless digital journey for anonymous shoppers. An anonymous shopper with an integration user profile can easily find, configure, and purchase products. This task involves using a suite of Connect REST APIs, persistent cart functionality, and standard Salesforce objects to create a consistent, high-volume customer management experience that boosts acquisition and streamlines industry-specific sales workflows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Communications Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d104484e74">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104484e74 ">To assign permission sets:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104484e74 ">
                <p>Assign Permission Sets</p>
                <p>AND</p>
                <p style="margin-bottom:0;">View Setup and Configuration</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104484e74 ">To assign a permission set license:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104484e74 ">Manage Users</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104484e74 ">To create and update the procedure plan definition:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104484e74 ">
                <p>Procedure Plan Access</p>
                <p>AND</p>
                <p style="margin-bottom:0;">Salesforce Pricing Design Time User</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104484e74 ">To configure pricing procedure:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104484e74 ">Salesforce Pricing Design Time User</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104484e74 ">To set up Salesforce Pricing:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104484e74 ">Salesforce Pricing Admin</td>

            </tr>
          </tbody>
        </table>

Before you begin, make sure that you have an org with Revenue Cloud license enabled. See [Revenue Cloud documentation](https://help.salesforce.com/s/articleView?id=ind.revenue_lifecycle_management.htm&language=en_US).

## Assign Integration User to Unauthenticated User

The Integration User, sometimes called the System User, is an internal, API-only user that integrates features across the Salesforce platform. The integration user allows Salesforce apps to securely access data on different properties.

When an end user submits a request on your website, your system acts as a middle layer, translating the request to Salesforce through APIs. After Salesforce processes the request, the response is sent back to your system, allowing you to control exactly which details are shown to the end user. To facilitate this secure communication, your system must authenticate by using the Integration User profile.

## Assign Permission Set License to Use Consumer Sales

Permission set licenses entitle users to access additional features not included in their assigned user license. You can assign any number of permission set licenses to the integration user.

For more information of Permission Set License,

1. From Setup, enter Users in the Quick Find box, then select **Users**.
2. Open the user record to assign the permission set license.
3. In the Permission Set License Assignments related list, click **Edit Assignments**.
4. Select the **Salesforce API Integration** permission set licenses.
5. Save your changes.

## Assign Permission Sets to Use Consumer Sales

Explore the recommended permission sets for integration users and make sure that they have the necessary access to perform critical tasks.

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Open the user's record.
3. In the Permission Set Assignments related list, click **Edit Assignments**.
4. Move these permission sets to the Enabled Permission Sets list.
    
    - Consumer Sales User
    - PlaceOrder API
    - Product Catalog Management Viewer
    - Salesforce Pricing Run Time User
    - Product Configurator
    - InitiateAmendment API
    - InitiateCancellation API
    - InitiateRenewal API
    - Assetize Order
    - Submit Transactions and Fulfillment User
    - ProductAndPriceConfigurationAPI
5. Save your changes.
6. Provide the integration user field-level access for the required objects.
    1. [Create a custom permission set.](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&language=en_US)
    2. From the Permission Set Overview page, click **System Permissions**.
    3. Click **Edit**, and select the **View Setup and Configuration permission**.
    4. Save your changes.
    5. Assign the created permission set to the integration user.
    6. [Enable the following field-level read access permission for these object fields.](https://help.salesforce.com/s/articleView?id=platform.perm_sets_objects_and_fields.htm&language=en_US)
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                      <thead class="slds-text-title_caps ">
                        <tr><th class="slds-cell-wrap" scope="col" id="d104484e424">Objects</th>
                        <th class="slds-cell-wrap" scope="col" id="d104484e427">Fields</th>
                      </tr></thead>
                      <tbody><tr class="">
                        <td class="slds-cell-wrap" data-label="Objects" headers="d104484e424">Orders</td>
                        <td class="slds-cell-wrap" data-label="Fields" headers="d104484e427">BillingAddress<p>ShippingAddress</p>
                        </td>
                      </tr>
                      <tr class="">
                        <td class="slds-cell-wrap" data-label="Objects" headers="d104484e424">Revenue Transaction Error Log</td>
                        <td class="slds-cell-wrap" data-label="Fields" headers="d104484e427">RelatedRecord2Id</td>
                      </tr>
                      <tr class="">
                        <td class="slds-cell-wrap" data-label="Objects" headers="d104484e424">Product</td>
                        <td class="slds-cell-wrap" data-label="Fields" headers="d104484e427">CustomDecompositionScope</td>
                      </tr>
                      <tr class="">
                        <td class="slds-cell-wrap" data-label="Objects" headers="d104484e424">Product Attribute Scope</td>
                        <td class="slds-cell-wrap" data-label="Fields" headers="d104484e427">Scope</td>
                      </tr>
                    </tbody></table>
    7. Save your changes.

## Create and Activate Your Pricing Procedure

To apply pricing rules and logic to calculate the final net price of a product, you must first clone a predefined pricing procedure available with Salesforce Pricing or build a custom one. This is necessary because Salesforce ships a predefined template, not an executable procedure, meaning templates can’t be directly configured for use.

Before you update the pricing procedure, acquaint yourself with the various pricing elements. See [Pricing Elements](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_element.htm&language=en_US).

1. Create a pricing procedure as per your business requirements by using these supported elements. For instructions, see [Build Your Pricing Procedures Using Salesforce Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_procedures.htm&language=en_US&type=5) and [Use Pricing Elements in Pricing Procedures](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_element.htm&language=en_US&type=5).
    
    - List Price
    - Attribute-Based Price
    - Bundle-Based Price
    - Tier Discount
    - Volume Discount
    - Manual Discount
    - Subscription Pricing
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_important.png)
    
    Important Make sure to use ConsumerSalesContext context definition or the extended context definition that you’ve created.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note
    
    In the Pricing Setting and List Price element, select the CurrencyIsoCode attribute as the currency.
2. Save your changes by assigning a version number, rank, and start date time.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note Select a **Start Date Time** that falls between the context definition's start time and the current date time.
3. Activate your pricing procedure.

## Create and Activate Procedure Plan Definitions for Consumer Sales

To create a flexible and comprehensive workflow that adapts to your business needs, use a Procedure Plan Definition to combine and sequence individual procedures into a single, unified plan. You can start quickly with a predefined template or customize one from scratch to meet your unique requirements.

Create ‌procedure plan definitions for WebCart and Order objects.

1. From Setup, in the Quick Find box, enter Procedure Plan Definitions, and then select **Procedure Plan Definitions**.
2. Click **New**.
3. Provide these details:
    1. Enter the title for the procedure plan definition.
    2. Enter the developer name for the procedure plan definition.
    3. Select **Consumer Sales** for the process type.
    4. Select the object for which you want to create a procedure plan definition.
        
        - WebCart
        - Order
    5. Select **ConsumerSalesContext** or the extended context definition that you’ve created for the context definition.
    6. Optionally, enter the description for the procedure plan definition.
4. Save your changes.
5. Open the procedure plan definition that you’ve created.
6. Click **Add** in the procedure plan sections.
    1. Select **Standard** as the procedure plan section.
    2. Enter the name of the procedure plan section.
    3. Select **Pricing Procedure** for the section type.
    4. Save your changes.
7. Expand the procedure plan section that you’ve created.
    1. Select **Pricing** for the phases to associate your procedure with a phase.
    2. Select **Default** as the resolution type.
    3. Select the pricing procedure that you have previously created for the procedure.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
        
        Note Make sure that the context definitions related to your procedure plan definition and pricing procedures are the same.
8. Save your changes and activate your procedure plan definition.

#### See Also

- [Give Integration Users API Only Access](https://help.salesforce.com/s/articleView?id=platform.integration_user.htm&language=en_US)
- [Best Practices for Configuring Your Integration User](https://admin.salesforce.com/blog/2023/best-practices-for-configuring-your-integration-user)
- [Permission Set License](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_overview.htm&language=en_US)
- [Assign Permission Sets to Use Revenue Cloud for Communications](https://help.salesforce.com/s/articleView?id=ind.comms_assign_permission_sets_for_communications_cloud_sales.htm&language=en_US)
- [Enable Object Permissions in Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_objects_and_fields.htm&language=en_US)
- [Build and Manage Procedure Plans](https://help.salesforce.com/s/articleView?id=ind.pricing_procedure_plan_framework.htm&language=en_US)
- [Create a Custom Procedure Plan Definition](https://help.salesforce.com/s/articleView?id=ind.pricing_create_a_custom_procedure_plan_definition.htm&language=en_US)