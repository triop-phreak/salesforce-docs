---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1ede7706b94b6a003397cb5605ba3a437753542d3d264af6c3ce0890703d3e8
title: Product Discovery Component Properties
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_product_discovery_component_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_discovery_component_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0dbb198400288d33ece4b4a18862756030bee201ad3f656ec9ae1075040785b0
description: Use the Product Discovery component properties to show only the information and options that your users need.
products:
  - Revenue Cloud
release: "264"
---
# Product Discovery Component Properties

Use the Product Discovery component properties to show only the information and options that your users need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

Here’s a table that lists all the properties and their descriptions. Keep in mind that the available properties vary across components.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102706e72">Property Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102706e75">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102706e78">Lightning App Builder</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102706e81">Product List Container Flow Component</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102706e84">Product List Page Flow Component</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Account ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enter the ID of the account that you want to show products for.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">No</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Record ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enter the ID of the product catalog that you want to list products for.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">No</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Run qualification procedure</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enable the property if you want the qualification procedure selected on the
              Product Discovery Settings page to run for the component.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Run pricing procedure</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">
              <p>This setting works only when Salesforce Pricing is enabled. </p>
              <p style="margin-bottom:0;">Enable the setting if you want the pricing procedure selected on the Product
                Discovery Settings page to run for the component.</p>
            </td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Let users configure products</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">
              <p style="margin-bottom:0;">Enable the property to configure products from the Browse Catalogs quick action
                from quote and order pages.</p>
            </td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Let users enter the quantity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enable the property for users to enter a quantity.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Let users select multiple products</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enable the property if you want to allow users to select multiple
              products.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Page Size</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enter the number of products that the page loads by default. When a user
              reaches the end of the list, the next set of products are loaded.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Add Products To</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">
              <p>Use this setting only if record types aren’t enabled for the object.</p>
              <p>Select the object that a user can add products to. For example, if you select
                Quote in the Add Products To field, then users see the Add to Quote and Add
                Selections to Quote buttons.</p>
              <p style="margin-bottom:0;">The list of objects that appear depends on the availability of other products.
                For example, the Quote and Order options appear in the dropdown list only if
                Transaction Management is available in your Salesforce org.</p>
            </td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Supported Views</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Select how products appear for users. If you select List and Tile views, users
              can switch between these views.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Default View</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">
              <p>If you select List and Tile Views in Supported Views, specify the default
                view.</p>
              <p style="margin-bottom:0;">When a user refreshes the page or starts a new session, the view returns to the
                default view.</p>
            </td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Tile View Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">
              <p>If you select tile view, specify the type of tile view.</p>
              <p>The basic tile shows only the image, name, and description.</p>
              <p style="margin-bottom:0;">The detailed tile shows the image, name, and description along with other
                information such as pricing, configuration options, product selling model, and
                additional fields based on the configured properties.</p>
            </td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Display Fields</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Select up to 3 additional standard or custom fields that you want to
              show.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Custom Action Label</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enter an action label for the product list page to add products to your record
              page.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">No</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Context Data Input Array</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enter the apex class of the list of records that determine product eligibility
              and calculate product prices.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">No</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Select catalogs from the product list page</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enable the property so that users can select and move between catalogs.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Show guided product selection</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">
              <p>The functionality provided in this setting is available only if users have
                enabled Guided Product Selection.</p>
              <p style="margin-bottom:0;">Enable this property to provide users access to Guided Product Selection. Users
                can answer questions to show specific products according to their
                requirements.</p>
            </td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Show smart product selection</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">
              <p>The functionality provided in this setting is available only if users have
                enabled Smart Product Selection.</p>
              <p style="margin-bottom:0;">Enable this property to use AI capabilities
                to show relevant products to users when they browse product catalogs.</p>
            </td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">No</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">View Cart</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enable the property so that users can view the selected products in the
              cart.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">No</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Product Catalog Id</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enter the ID of the product catalog that you want to list products for.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Product Catalog Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enter the name of the product catalog that you want to list products
              for.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Object API Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enter the API name of the transaction record object, such as Quote or
              Order.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Group Transaction Id</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enter the ID of the specific group within a transaction (e.g., a Quote Group)
              to which products should be added. </td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Group Transaction Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enter the name of the transaction group to which products should be
              added.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Discover Products Context</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enter the Apex class that defines the context for product discovery to tailor
              the list based on specific business logic.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Transient Line Save Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enable this property if the component is being used within a Transient Line
              Save flow to manage temporary line item records.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Run Qualification Procedure</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enable the property if you want the qualification procedure selected on the
              Product Discovery Settings page to run for the component.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Configure Products</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enable the property if you want to allow users to configure products from the
              Browse Catalogs quick action from quote and order pages.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Configure Quantity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enable the property if you want to allow users to enter a product
              quantity.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Select Multiple Products</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enable the property if you want to allow users to select multiple products
              simultaneously.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">View Product Image</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enable this property if you want product images to be visible to users in the
              list or tile views.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">View Product Prices</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enable this property if you want users to see the list price for products in
              the list.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">View Cart</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enable the property so that users can view the selected products in the
              cart.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Number of Products</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enter the number of products that the page loads by default. The minimum is 12
              and the maximum is 100.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Tile View Label</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Specifies the tile variant. Supported values are Basic Tile and Detailed
              Tile.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Additional Fields</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Select up to 3 additional standard or custom fields from the Product2 object
              that you want to show in the list.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Maximum Values per Facet</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enter the maximum number of filter values (facet values) that a user can see
              within a single filter category.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Maximum number of Facets</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enter the maximum number of filter categories (facets) available to the user
              for narrowing down products.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Show Message Bar</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enable this property to display a bar at the top of the page showing error,
              warning, and info messages from configuration rules.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Recommended Products</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Enable this property to display a tab for recommended products based on the
              Configuration Rules on the current transaction.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Configure Action Display Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Optional. Shows the Configure icon as a button with a label when set to True.
              Defaults to False.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Configure Label</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Specifies the custom text to show on the configure button. Applicable only when
              Configure Action Display Type is True. Defaults to Configure.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Hide Add for Configurable Products</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Hides the Add button for configurable products when set to True. Defaults to
              False.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e72 ">Hide Add for Static Products</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e75 ">Hides the Add button for static products when set to True. Defaults to
              False.</td>

            <td data-label="Lightning App Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e78 ">Yes</td>

            <td data-label="Product List Container Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e81 ">Yes</td>

            <td data-label="Product List Page Flow Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d102706e84 ">Yes</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note When you create an apex class to create additional context data for your records, you must configure it in the Context Data Input Array property of your product list component.