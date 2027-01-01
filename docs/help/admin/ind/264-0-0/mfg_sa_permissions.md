---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 871a267ed4ea7af067a39e0c62b01d3ef4435aeb3bf34f29bbfafc6a094099cc
title: Sales Agreements Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sa_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sa_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 153e1076972978215b19097b481c55a1bdd847ec2d818db4f0ea94aee231423e
description: Salesforce admins, key account managers, and other users require specific permissions to set up, create, and manage sales agreements.
products:
  - Manufacturing
release: "264"
---
# Sales Agreements Permissions

Salesforce admins, key account managers, and other users require specific permissions to set up, create, and manage sales agreements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Permission Sets

To use the revenue management features for Sales Agreements, your org must include Revenue Cloud features.

Review the permission sets that each persona needs to set up and use Sales Agreements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25.706940874035993%">
          <col style="width:40.87403598971723%">
          <col style="width:33.41902313624679%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34557e83">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34557e86">Permission Set</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34557e89">Who Needs The permission Set</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d34557e83 ">Sales Agreements Foundations</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e86 ">Manufacturing Sales Agreements Psl</td>

            <td data-label="Who Needs The permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e89 ">Key account managers who use sales agreements to manage run-rate
              business.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e86 ">Manufacturing Sales Agreements For Community Psl</td>

            <td data-label="Who Needs The permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e89 ">Partner users who collaborate on sales agreements to track the planned and
              actual revenue, and quantity of products.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" rowspan="12" style="vertical-align:top;" headers="d34557e83 ">Revenue Management Features for Sales Agreements</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e86 ">Context Service Admin</td>

            <td data-label="Who Needs The permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e89 ">Admins who set up Context Service and create and manage context definitions for
              pricing, catalog management, product discovery, and product configurator
              features.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e86 ">Context Service Runtime</td>

            <td data-label="Who Needs The permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e89 ">Users who use context service with pricing, catalog management, product
              discovery, and product configurator features.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e86 ">Product Catalog Management Designer</td>

            <td data-label="Who Needs The permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e89 ">Product designers who design the product catalog and set up the product
              discovery experience.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e86 ">Product Catalog Management Viewer</td>

            <td data-label="Who Needs The permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e89 ">Key account managers who view the product catalog and use the product discovery
              experience to add products to sales agreements.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e86 ">Salesforce Pricing Admin</td>

            <td data-label="Who Needs The permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e89 ">Admins who set up Salesforce Pricing and manage Salesforce Pricing objects and
              features.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e86 ">Salesforce Pricing Manager</td>

            <td data-label="Who Needs The permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e89 ">Pricing managers who manage pricing rules for sales agreements.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e86 ">Salesforce Pricing Design Time User</td>

            <td data-label="Who Needs The permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e89 ">Key account managers who use rules-drive prices for sales agreements.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e86 ">Pricing Features for Sales Agreement</td>

            <td data-label="Who Needs The permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e89 ">Users who use the pricing features for sales agreements.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e86 ">Product Catalog Features for Sales Agreement</td>

            <td data-label="Who Needs The permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e89 ">Users who use the product discovery features for Sales Agreements.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e86 ">Product Configurator</td>

            <td data-label="Who Needs The permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e89 ">Users who use the product configurator to configure attributes for products in
              sales agreements.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e86 ">Product Catalog Features for Sales Agreements in Experience Cloud </td>

            <td data-label="Who Needs The permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e89 ">Partner users who use the product catalog and discovery features for Sales
              Agreements in Experience Cloud.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e86 ">Pricing Features for Sales Agreements in Experience Cloud </td>

            <td data-label="Who Needs The permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d34557e89 ">Partner users who use the pricing features for Sales Agreements in Experience
              Cloud.</td>

          </tr>
        </tbody>
      </table>

## Additional Access for Sales Agreement Features

Reduce data corruption due to user errors and help maintain data sanctity by controlling access to the ability to mass update a sales agreement. Clone the Manufacturing Sales Agreements and the Manufacturing Sales Agreements For Community permission sets, disable the Mass Update for Sales Agreement system permissions, and assign the permission set to users.

![Enable or disable mass update](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/sa_clone_permission_set.png)

#### See Also

- [Update Multiple Values in Agreement Terms](https://help.salesforce.com/s/articleView?id=ind.sa_user_revisesa_task.htm&release=264.0.0&type=5 "Simultaneously update multiple values of a draft or activated sales agreement. Concurrently update the values of all products or categories, or up to 350 products or categories for all schedules or multiple schedules.")