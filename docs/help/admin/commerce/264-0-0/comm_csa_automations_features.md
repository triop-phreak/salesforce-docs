---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b208c325db883842bb8e3b74314c0b39164d0c9b995a1b9539ea980b8e536cec
title: Set Up Commerce Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_csa_automations_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_csa_automations_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08929bdaaab3e17217480fbf936d77bcd86a0f391b719dc47304d178e34b38e0
description: If you choose not to use the Commerce Setup Assisant, you can manually set up your Commerce org and store.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Set Up Commerce Manually

If you choose not to use the Commerce Setup Assisant, you can manually set up your Commerce org and store.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

If you prefer to use the Commerce Setup Assistant, see [Set Up Commerce with the Automated Assistant](https://help.salesforce.com/s/articleView?id=commerce.comm_quick_start.htm&release=264.0.0&type=5 "Use the automated and guided assistant to configure your Salesforce org for Commerce and create an online store. Preview and polish the store before going live.").

## Install and Set Up Commerce Features

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79043e62">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79043e65">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79043e68">Instructions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e62 ">Experience Cloud</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e65 ">Enable Experience Cloud.</td>

            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e68 ">Go to <span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol">Feature Settings</strong> | <strong class="uicontrol">Digital Experiences</strong> | <strong class="uicontrol">Settings</strong></span>, and then select <strong class="uicontrol">Enable Digital
                Experiences</strong>.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e62 ">Commerce app</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e65 ">The refreshed Commerce app installs and configures required settings such as
              licenses, features, and profiles.</td>

            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e68 ">Go to <span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol">Feature Settings</strong> | <strong class="uicontrol">Commerce</strong> | <strong class="uicontrol">Settings</strong></span>, and enable Commerce and, if necessary, the refreshed Commerce
              app.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e62 ">Salesforce Payments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e65 ">Salesforce Payments streamlines your checkout process and provides secure
              transactions for your customers. </td>

            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e68 ">Go to <span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol"> Feature Settings</strong> | <strong class="uicontrol">Payments</strong></span>, and then click <strong class="uicontrol">Enable</strong>.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e62 ">Order Management</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e65 ">Order Management handles all aspects of the order lifecycle, including order
              capture, fulfillment, shipping, payment processing, and service.</td>

            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e68 ">
              <p>Go to <span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol">Feature Settings</strong> | <strong class="uicontrol">Order Management</strong> | <strong class="uicontrol">Setup</strong></span>, and turn on Order Management. </p>
              <p>In Setup, find and select
                <strong class="uicontrol">Order Settings</strong>, and enable these settings:
              </p>
              <ul>
                <li>Enhanced orders</li>

                <li>Enhanced commerce orders</li>

                <li>Optional price books</li>

                <li>Negative quantity</li>

                <li>Zero quantity</li>

                <li>Order events</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e62 ">Omnichannel Inventory</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e65 ">Omnichannel Inventory delivers near real-time inventory availability across
              your fulfillment channels.</td>

            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e68 ">Go to <span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol">Feature Settings</strong> | <strong class="uicontrol">Omnichannel Inventory</strong></span>, and turn on Omnichannel Inventory. Then, go to <span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol">Object Manager</strong> | <strong class="uicontrol">Location</strong> | <strong class="uicontrol">Fields &amp; Relationships</strong> | <strong class="uicontrol">Location Type</strong></span>, and add new Location Type Picklist Values. </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e62 ">HTTP security settings</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e65 ">HTTP security settings protect your site from session hijacking and cross-site
              scripting by requiring cookies to be accessed only through HTTP requests.</td>

            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e68 ">Go to <span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol"> Security</strong> | <strong class="uicontrol">Session Settings</strong></span>, and select <strong class="uicontrol">Require HttpOnly
                attribute</strong>.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e62 ">Sharing settings</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e65 ">Sharing settings control access to Commerce objects, such as Account and
              Contract, Order, Product, and Location and Location Group objects. </td>

            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e68 ">Go to <span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol"> Security</strong> | <strong class="uicontrol">Sharing Settings</strong></span>. Under Organization-Wide Defaults, click <strong class="uicontrol">Edit</strong>
              and modify the defaults. See <a href="https://help.salesforce.com/s/articleView?id=commerce.commerce_configure_sharing_settings.htm&amp;release=264.0.0&amp;type=5" title="Configure these defaults internal and external access settings for Commerce, Location, and Location Group objects.">Sharing Settings</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e62 ">Order related flow templates</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e65 ">Order-related flows let your customers cancel orders, exchange items, process
              returns, and more. See <a href="https://help.salesforce.com/s/articleView?id=commerce.om_flows.htm&amp;language=en_US" target="_blank">Salesforce Order Management Flows</a></td>

            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e68 ">To create flow templates manually, go to <span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol">Process Automation</strong> | <strong class="uicontrol">Flows</strong></span>. Clone and activate the order-related flows, create records, and add
              flows to the Actions &amp; Recommendations component.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e62 ">Payments digital experience site</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e65 ">You Experience Cloud site acts as a data channel between the payment gateway
              and Salesforce Payments.</td>

            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e68 ">Find this site, sfpwebhook, at <span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol">Digital Experiences</strong> | <strong class="uicontrol">All Sites</strong></span>. To create the payments digital experience site manually, see <a href="https://help.salesforce.com/s/articleView?id=commerce.payments_data_channel_setup.htm&amp;type=5&amp;language=en_US" target="_blank">Set up a Channel for Payment Data</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e62 ">Commerce Order Routing</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e65 ">Order routing improves the efficiency of order fulfillment by configuring
              routing, fulfillment, and inventory automation.</td>

            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e68 ">Before you enable order routing, enable Order Management System (OMS) and
              Omnichannel Inventory (OCI). Then install the <a href="http://sfdc.co/OMSLiteDOM" target="_blank">order routing package</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e62 ">Dashboards and reports installation</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e65 ">Dashboards provide insights into your customer behavior, product performance,
              and revenue data. </td>

            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e68 ">For complete instructions on enabling dashboards and reports, see <a href="https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_analytics.htm&amp;release=264.0.0&amp;type=5" title="Use the Commerce Analytics dashboards to monitor business performance in B2B stores.">Set Up Commerce Dashboards and Reports</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e62 ">Person Accounts</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e65 ">
              <p>Person accounts provide a more personalized shopping experience and let guest
                shoppers access your store without creating an account. If you have a D2C store,
                person accounts are required. For a B2B store, enable person accounts to let guest
                shoppers use your store.</p>
              <p style="margin-bottom:0;">After Person Accounts is enabled, it can’t be disabled. We recommend that you
                create a sandbox to preview how Person Accounts affect your Salesforce org.</p>
            </td>

            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e68 ">For complete instructions on enabling Person Accounts, see <a href="https://help.salesforce.com/s/articleView?id=commerce.commerce_enable_person_accounts.htm&amp;release=264.0.0&amp;type=5" title="Person accounts are required for D2C stores, which use them to represent shoppers who visit the store and purchase products. Person accounts are optional for B2B stores, which typically use business accounts that include multiple buyers. You can either set up person accounts through the automated process from the Commerce Setup Assistant setup page or manually. This topic describes the steps to use to enable person accounts manually, without using Commerce Setup Assistant.">Enable Person Accounts
                for Commerce</a>.</td>

          </tr>
        </tbody>
      </table>

## Create Profiles and Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79043e455">Profile</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79043e458">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79043e461">Manual Setup Instructions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Profile" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e455 ">Commerce Business User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e458 ">This profile can create internal users, such as Commerce admins and
              merchandisers.</td>

            <td data-label="Manual Setup Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e461 ">Go to <span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol">Users</strong> | <strong class="uicontrol">Profiles</strong></span>. Create a profile named Commerce Business User Profile and then
              configure the profile for your internal users. See <a href="https://help.salesforce.com/s/articleView?id=commerce.commerce_configure_internal_users.htm&amp;type=5&amp;language=en_US" target="_blank">Configure Internal Users for Commerce</a>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Profile" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e455 ">Omnichannel Inventory Manager </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e458 ">This profile can access Omnichannel Inventory features. </td>

            <td data-label="Manual Setup Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e461 ">Go to <span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol">Permission Sets</strong> | <strong class="uicontrol">Omnichannel Inventory Manager</strong></span>, and click <strong class="uicontrol">Manage Assignments</strong>. Click
              <strong class="uicontrol">Add Assignments</strong>, and assign users to the permission set.
              Assigning the Omnichannel Inventory Manager permission set also assigns an
              Omnichannel Inventory license to that user.
            </td>

          </tr>
          <tr class="">
            <td data-label="Profile" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e455 ">System Administrator</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e458 ">This profile can access setup functionality, including tasks related to users,
              profiles, and order-related objects.</td>

            <td data-label="Manual Setup Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e461 ">
              <p>Go to <span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol">Profiles</strong> | <strong class="uicontrol">System Administrator</strong></span>. Click <strong class="uicontrol">Edit</strong> and set up field-level security
                for Order, Order Product, Shipment, Shipment Item, Order Adjustment Group, and
                Order Delivery Group.</p>
              <p style="margin-bottom:0;">For details about the access levels, see <a href="https://help.salesforce.com/s/articleView?id=commerce.om_impl_field_level_security.htm&amp;language=en_US" target="_blank">Configure Location Field-Level
                  Security</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Profile" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e455 ">Payments Administrator</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e458 ">This profile can configure and manage Salesforce Payments, merchant accounts,
              and payment method sets. </td>

            <td data-label="Manual Setup Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e461 ">Go to <span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol">Permission Sets </strong> | <strong class="uicontrol">Payments Administrator</strong></span>, and then click <strong class="uicontrol">Manage Assignments</strong>. Add the
              System Administrator. </td>

          </tr>
          <tr class="">
            <td data-label="Profile" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e455 ">Shopper Profile</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e458 ">This profile can purchase items on a D2C store.</td>

            <td data-label="Manual Setup Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e461 ">Go to <span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol">Profiles</strong></span>. Clone the External Apps Login User and save it as <kbd>Shopper
                Profile</kbd>. Then go to <span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol">Permission Set Groups</strong></span> and create a permission set group named <kbd>Shopper
                PSG</kbd>. Click <strong class="uicontrol">Permission Sets in Groups</strong> and add
              the Shopper permission.</td>

          </tr>
        </tbody>
      </table>

## Configure Page Layouts

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79043e649">Layout</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79043e652">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79043e655">Instructions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e649 ">Account page</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e652 ">Manages customer accounts, including contact point addresses and buyer
              groups.</td>

            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e655 ">
              <p>Go to <span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol"> Object Manager</strong> | <strong class="uicontrol"> Account</strong> | <strong class="uicontrol">Page Layouts</strong></span>, and create a Commerce Account Layout. Add related lists for Contact
                Point Addresses and Buyer Groups. </p>
              <p style="margin-bottom:0;">Return to Page Layouts&nbsp;and select <span class="menucascade"><strong class="uicontrol">Page Layout Assignment</strong> | <strong class="uicontrol">Edit Assignment</strong></span>. Assign the layout to the Commerce Business User
                Profile.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e649 ">Commerce Product page</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e652 ">Organizes all your product information, including SKUs, classes, and
              categories.</td>

            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e655 ">
              <p>Go to <span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol">Object Manager</strong> | <strong class="uicontrol"> Product</strong> | <strong class="uicontrol">Page Layouts</strong></span>, and create a Commerce Product Layout. In the Commerce Product Layout
                section:</p><a name="comm_csa_automations_features__ul_sh2_44h_2cc"><!-- --></a>
              <ul id="comm_csa_automations_features__ul_sh2_44h_2cc">
                <li>Add fields for Product SKU, Product Class, and Stock Keeping Unit to the
                  Product Detail section. </li>

                <li>Add related lists for Related Product Categories, Commerce Entitlement
                  Policies, and Related Product Selling Model Option.</li>

              </ul>
              <p style="margin-bottom:0;">Return to Page Layouts&nbsp;and select <span class="menucascade"><strong class="uicontrol">Page Layout Assignment</strong> | <strong class="uicontrol">Edit Assignment</strong></span>. Assign the layout to the Commerce Business User
                Profile.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e649 ">Price Book Entry page</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e652 ">Adds Active Price Adjustment and Product Selling Model related lists to the
              price book entry page.</td>

            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e655 ">Go to <span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol">Object Manager</strong> | <strong class="uicontrol"> Price Book Entry</strong> | <strong class="uicontrol">Page Layouts</strong> | <strong class="uicontrol">Price Book Entry</strong></span>. Select Related Lists, and drag Active Price Adjustment and Product
              Selling Model to the Related Lists section. Save the layout as Commerce Price Book
              Entry.</td>

          </tr>
          <tr class="">
            <td data-label="Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e649 ">Product page</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e652 ">Creates and configures product sets and add the Child Components related list
              to the product page.</td>

            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e655 ">Go to <span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol">Object Manager</strong> | <strong class="uicontrol"> Product</strong> | <strong class="uicontrol">Page Layouts</strong> | <strong class="uicontrol">Product Layout</strong></span>. Select <strong class="uicontrol">Related Lists</strong>, and drag the Child
              Components related list to the Related Lists section.</td>

          </tr>
          <tr class="">
            <td data-label="Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e649 ">Order page</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e652 ">Manages orders, including sales stores and order delivery groups.</td>

            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e655 ">
              <p>Go to <span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol">Object Manager</strong> | <strong class="uicontrol"> Order</strong> | <strong class="uicontrol">Page Layouts</strong></span>, and create a Commerce Order Layout. In the Order Layout section:</p><a name="comm_csa_automations_features__ul_gjb_q4h_2cc"><!-- --></a>
              <ul id="comm_csa_automations_features__ul_gjb_q4h_2cc">
                <li>Add a field for Sales Store ID. </li>

                <li>Add a related list for Order Delivery Groups.</li>

              </ul>
              <p style="margin-bottom:0;">Return to Page Layouts&nbsp;and select <span class="menucascade"><strong class="uicontrol">Page Layout Assignment</strong> | <strong class="uicontrol">Edit Assignment</strong></span>. Assign the layout to the Commerce Business User
                Profile.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e649 ">Order Summary Lightning Record page</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e652 ">Condenses order details to one view and access order-servicing flows in Actions
              &amp; Recommendations.</td>

            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d79043e655 ">Go to <span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol">Object Manager</strong> | <strong class="uicontrol">Lightning Record Pages</strong></span>, and create a Order Summary Lightning Record Page. </td>

          </tr>
        </tbody>
      </table>

## Create a B2B Store

  
| Step | Description | Instructions |
| --- | --- | --- |
| Create a store | Create a B2B store, a Commerce Reorder portal, or a Pay Now store. | Go to **Setup** | **Store**, and click **Create a Store**. Follow the guided steps. For more in-depth information about languages, locales, currencies, URL naming conventions, and more, see [Store Setup Considerations](https://help.salesforce.com/s/articleView?id=commerce.comm_store_setup_considerations.htm&release=264.0.0&type=5 "The Commerce Setup Assistant and the Store Setup Assistant work together to create a guided path for store creation. This path is simplified to get you up and selling as fast as possible. However, you can customize a store for your specific needs by configuring locales, languages, and currencies. If you haven’t configured these before creating your store, only the default options configured for your Salesforce org show. You can update these values after creating your store."). |
| Complete required store setup | Complete the required setup tasks to get your store running. | Click each task on the store home page and follow the prompts. For more information and documentation resources, see [Commerce Store Setup Tasks](https://help.salesforce.com/s/articleView?id=commerce.comm_store_setup_tasks.htm&type=5&language=en_US). To see what your store looks like at any stage of the process, click **Preview**. |
| Complete optional store setup | The store setup assistant recommends additional tasks to get your store ready for customers. | Click each task on the store home page and follow the prompts. See [Start Selling Online](https://help.salesforce.com/s/articleView?id=commerce.comm_createstore.htm&release=264.0.0&type=5 "The store is where shoppers and buyers go to view, select, and purchase your products. We provide the Commerce Store template to get you started creating B2B stores."). |
| Activate store | After you’ve completed the setup steps, it’s time to activate your store. | On the store page, click **Activate**. |

#### See Also

- [Salesforce Payments](https://help.salesforce.com/s/articleView?id=commerce.payments_product_intro.htm&language=en_US)
- [Omnichannel Inventory](https://help.salesforce.com/s/articleView?id=commerce.inv_omnichannel_inventory.htm&type=5&language=en_US)
- [Reports and Dashboards](https://help.salesforce.com/s/articleView?id=analytics.analytics_overview.htm&type=5&language=en_US)
- [Profiles](https://help.salesforce.com/s/articleView?id=platform.admin_userprofiles.htm&type=5&language=en_US)