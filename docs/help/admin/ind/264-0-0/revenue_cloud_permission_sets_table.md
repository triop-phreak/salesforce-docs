---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bce4f4fbd1a9bb8bd63cc8aba6b6ca19c51f89f82abc7ed783127216401b108
title: Assign Revenue Cloud Permission Sets to Your Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_cloud_permission_sets_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_cloud_permission_sets_table.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b29fca8f473509d44dec123782388df71b685f1b077f79a15c7638f1cd517667
description: This table outlines the recommended permission set assignments for your users. You can customize each user by assigning the appropriate permission sets based on your business requirements.
products:
  - Revenue Cloud
release: "264"
---
# Assign Revenue Cloud Permission Sets to Your Users

This table outlines the recommended permission set assignments for your users. You can customize each user by assigning the appropriate permission sets based on your business requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If you don’t see certain permission sets, you may need to enable the features they are associated with first. For example, Product Configuration Rules Designer and Product Configurator are only available after Configure Products at Runtime is enabled in Revenue Settings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:32.467532467532465%">
          <col style="width:34.740259740259745%">
          <col style="width:32.79220779220779%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27832e85">User</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27832e88">Permission Set Name </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27832e91">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" rowspan="13" style="vertical-align:top;" headers="d27832e85 ">Admin</td>

            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Accounts Receivables Admin</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Set up accounting periods and legal entities accounting periods, close legal
              entities accounting periods and accounting periods, and manage general ledger
              accounts and general ledger account assignment rules.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Billing Admin</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Help billing admins configure billing policies and treatments, define policies,
              establish default treatments, and assign user permissions. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Context Service Admin</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Let admins create and manage all context service objects and context
              definitions.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Data Pipelines Base User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Let users manage connections, create and run recipes, and monitor jobs in Data
              Manager.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Fulfillment Manager/Operator</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Gives users access to all runtime entities and interfaces for managing and
              fulfilling orders. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 "> OmniStudio Admin </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Allows admin users to configure OmniScripts, DataRaptors, Integration
              Procedures, and FlexCards. This permission set also provides calculation runtime
              access. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Product Configuration Rules Designer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Create and manage product configuration rules in Configurator with Business
              Rules Engine.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Product Discovery Admin </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Gives access to customize the product browsing experience. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Salesforce Pricing Admin </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Allows org users to manage the setup pages. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Payment Admin</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Let payment admins create payment gateway provider and configure payment
              gateway. They also create and manage payment schedule policies, treatments,
              distribution methods, and other payment schedule functionalities.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Payment Operations User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Let payment operations users schedule payment runs.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Tax Admin</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Let tax admins configure the tax engine, establish tax policies, and define tax
              treatment for billing.</td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e85 ">DRO Admin </td>

            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">DRO Admin User </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides maximum access to the user. This user permission can independently do
              all the actions which can be done combined by all DRO personas. It provides CRUD
              access on all DRO entities. It is used when a user needs to behave as an
              administrator for DRO. </td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" rowspan="18" style="vertical-align:top;" headers="d27832e85 ">Product and Pricing Admin</td>

            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Product Catalog Management Viewer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides read access to Product Catalog Management objects and APIs, and
              permission to browse products by using Product Discovery.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Product Catalog Management Designer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides product designers read-write access to Product Catalog Management
              objects and APIs, and permission to set up Product Discovery and customize the
              product browsing experience.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Product Configuration Rules Designer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Create and manage product configuration rules in Configurator with Business
              Rules Engine.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Product Configuration Constraints Designer </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Create and manage constraint types and rules in Configurator with Constraint
              Rules Engine.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Constraint Rules Engine Licenseless</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Enable the Constraint Rules Engine to access Salesforce standard objects for
              use in table constraints.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 "> Rules Engine Designer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Permissions include access to run expression sets and lookup tables, access to
              Business Rules Engine objects, and use of context definition tags as list variables
              in expression sets.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Product Discovery User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Gives access to use the product browsing experience.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">CalculatePrices API</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides Quote and Order Capture Admin, Sales Rep, and Salesforce Operations
              Rep read-write access to Quotes, Orders, and Assets using API.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Salesforce Pricing Admin</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Allows org users to manage the setup pages.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Salesforce Pricing Manager</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Allows create, read, and edit access on all pricing objects and
              features.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 "> Rules Engine Runtime</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Permissions include access to run expression sets and lookup tables, and read
              access to Business Rules Engine objects.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Salesforce Pricing Design Time User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Allows create, read, update, and delete access on all design time
              objects.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Salesforce Pricing Run Time User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Gives read access on all Salesforce Pricing objects.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Product Configurator</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides read-write access on Product Configurator objects and APIs.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">ProductImport API</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides Quote and Order Capture Admin, Sales Rep, and Salesforce Operations
              Rep read-write access to Quotes, Orders, and Assets by using API. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Product Discovery Admin</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Gives access to customize the product browsing experience. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">ProductAndPriceConfiguration API</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides Quote and Order Capture Admin, Sales Rep, and Salesforce Operations
              Rep read-write access to Quotes, Orders, and Assets by using API.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Document Builder User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides Quote and Order Capture Admin, Sales Rep, Salesforce Operations Rep
              read-write access to Quotes, Orders, Assets objects and APIs.</td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" rowspan="19" style="vertical-align:top;" headers="d27832e85 ">Sales Ops User</td>

            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Product Discovery User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Gives access to use the product browsing experience.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Create Orders from Quotes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides Sales Rep and Salesforce Operations Rep read-write access to Quotes,
              Orders, and Assets using API.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">PlaceOrder API</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides Sales Rep and Salesforce Operations Rep read-write access to Orders
              using APIs.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 "> Rules Engine Runtime </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Permissions include access to run expression sets and lookup tables, and read
              access to Business Rules Engine objects.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Product Catalog Management Viewer </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides Sales Agents read access to Product Catalog Management objects and
              APIs, and permission to browse products by using Product Discovery. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Salesforce Pricing Run Time User </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Allow read access for all Salesforce Pricing objects. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Product Configurator</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides users read-write access to Product Configurator objects and APIs.
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 "> Assetize Order </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides Salesforce Operations Rep read-write access to Asset Lifecycle objects
              and APIs. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 "> InitiateAmendment API </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides Salesforce Operations Rep read-write access to Asset Lifecycle objects
              and APIs. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">InitiateCancellation API </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides Salesforce Operations Rep read-write access to Asset Lifecycle objects
              and APIs. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">InitiateRenewal API </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides Salesforce Operations Rep read-write access to Asset Lifecycle objects
              and APIs. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">CreateContract API </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides Sales Rep and Salesforce Operations Rep read-write access to Quotes,
              Orders, and Assets using API. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">CalculatePrices API </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides Quote and Order Capture Admin, Sales Rep, and Salesforce Operations
              Rep read-write access to Quotes, Orders, and Assets using API. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">ProductImport API </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides Quote and Order Capture Admin, Sales Rep, and Salesforce Operations
              Rep read-write access to Quotes, Orders, and Assets using API. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">CalculateTaxes API </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides Sales Rep and Salesforce Operations Rep read-write access to Quotes,
              Orders, and Assets using API. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">ProductAndPriceConfiguration API </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides Quote and Order Capture Admin, Sales Rep, and Salesforce Operations
              Rep read-write access to Quotes, Orders, and Assets using API. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Submit Transactions User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Allows a user to submit an order and call the invocable submitOrder action, but
              doesn't give access to any design or fulfillment tasks. If a user with this
              permission set submits an order, make sure that you name either a DRO Admin User or
              an Submit Transactions User as the fulfillment user.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Price and Tax Calculation for Quoting </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides Sales Rep read-write access to Quotes using APIs.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Document Builder User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides Quote and Order Capture Admin, Sales Rep, and Salesforce Operations
              Rep read-write access to Quotes, Orders, Assets objects and APIs</td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" rowspan="15" style="vertical-align:top;" headers="d27832e85 ">Sales Rep</td>

            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Create Orders from Quotes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides Sales Rep, Salesforce Operations Rep read-write access to Quotes,
              Orders, and Assets using API.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">ProductAndPriceConfiguration API </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 "> Provides Quote and Order Capture Admin, Sales Rep, Salesforce Operations Rep
              read-write access to Quotes, Orders, and Assets using API. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Usage Management Run Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Allows org users read-only access to all Usage Management objects.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">CalculateTaxes API </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides Sales Rep and Salesforce Operations Rep read access to objects
              required to calculate taxes on Quotes and Orders. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">ProductImport API </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides Quote and Order Capture Admin, Sales Rep, and Salesforce Operations
              Rep read-write access to Quotes, Orders, and Assets using API. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Price and Tax Calculation for Quoting </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides Sales Rep read-write access to Quotes using APIs. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">CalculatePrices API </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides Sales Rep and Salesforce Operations Rep read access to objects
              required to calculate prices on Quotes and Orders.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">CreateContract API </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides Sales Rep and Salesforce Operations Rep read-write access to Quotes,
              Orders, and Assets using API. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Product Discovery User </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Gives access to use the product browsing experience. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 "> Rules Engine Runtime </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Permissions include access to run expression sets and lookup tables, and read
              access to Business Rules Engine objects.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Salesforce Pricing Run Time User </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Allow read access for all Salesforce Pricing objects. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Product Catalog Management Viewer </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides Sales Agents read access to Product Catalog Management objects and
              APIs, and permission to browse products by using Product Discovery. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Product Configurator </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides users read-write access to Product Configurator objects and APIs.
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">PlaceOrder API </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides Sales Rep and Salesforce Operations Rep read-write access to Orders
              using APIs. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Document Builder User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides Quote and Order Capture Admin, Sales Rep, and Salesforce Operations
              Rep read-write access to Quotes, Orders, Assets objects and APIs</td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e85 ">Billing Admin</td>

            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Billing Admin</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Configure billing policies, treatments and legal entities, define policies,
              manage org defaults, and assign user permissions. </td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e85 ">Accounts Receivables Admin </td>

            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Accounts Receivables Admin </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Set up accounting periods and legal entities accounting periods, close legal
              entities accounting periods and accounting periods, and manage general ledger
              accounts and general ledger account assignment rules.</td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e85 ">Billing Operations User </td>

            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Billing Operations User </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 "> Schedule invoice runs and manage runtime invoicing operations. </td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e85 ">Billing Customer Service User</td>

            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Billing Customer Service User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Generate invoices on demand for accounts and transactions, and suspend and
              resume billing.</td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e85 ">Credit Memo Operations User </td>

            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Credit Memo Operations User </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Create, edit, and monitor credit memos. </td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e85 ">Payments Admin</td>

            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Payment Admin</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Let payment admins create payment gateway provider and configure payment
              gateway. They also create and manage payment schedule policies, treatments,
              distribution methods, and other payment schedule functionalities.</td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e85 ">Payments Operation User</td>

            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Payment Operations User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Let payment operations users schedule payment runs.</td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e85 ">Tax Admin </td>

            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Tax Admin </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Configure the tax engine, establish tax policies, and define tax treatment for
              billing. </td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e85 ">Billing Experience Cloud User</td>

            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Billing Experience Cloud User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Let billing experience cloud users view and download invoices, select a payment
              method, or add a saved payment method to make payments on outstanding invoice
              balances.</td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e85 ">&nbsp;</td>

            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Billing Einstein Experience Cloud User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Allows the Billing Service Agent to view and query billing schedules, invoice,
              milestone, and usage-related details in Experience Cloud sites.</td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e85 ">Fulfillment User</td>

            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">DRO Admin and Order Submit User </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">The user whose permissions are used throughout the fulfillment process in DRO,
              unless you specify a different user at a more granular level. </td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e85 ">&nbsp;</td>

            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Assetize Order </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides the permission to perform assetization of line items when the
              fulfillment plan is run in the context of fulfillment user. </td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e85 ">Fulfillment Designer </td>

            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Fulfillment Designer </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provide complete access to design time entities belonging to PCM and DRO. This
              permission enables CRUD access on all design-time entities. </td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e85 ">Fulfillment Operator/Manager</td>

            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Fulfillment Manager/Operator</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Provides acess to all runtime records and read access to some design-time
              records. It allows you to change the state of a step, and view Fulfillment plan UI
              and decomposition UI.</td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e85 ">Usage Designer</td>

            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Usage Management Design Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Allows access to Usage Management design time features.</td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e85 ">&nbsp;</td>

            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Usage Management Run Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Allows org users read-only access to all Usage Management objects.</td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e85 ">&nbsp;</td>

            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Usage Design User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Gives create, read, update and delete access to all usage design-time
              objects.</td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e85 ">&nbsp;</td>

            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Use Data Processing Engine</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Allow users to access the features of Data Processing Engine to transform data
              that’s available in your Salesforce org.</td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e85 ">Account Executive </td>

            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Wallet Management User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Allow org users create, read, update, and delete access to all Wallet
              Management objects and features.</td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e85 ">&nbsp;</td>

            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e88 ">Submit Transactions and Orchestrate User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27832e91 ">Submit transactions to Dynamic Revenue Orchestrator and call the invocable
              orchestrateTransaction action. As it is related to non sales transactions access of
              product, decomposition related entity permissions are excluded</td>

          </tr>
        </tbody>
      </table>