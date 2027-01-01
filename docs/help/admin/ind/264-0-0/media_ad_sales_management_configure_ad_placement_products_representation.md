---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 158132a72f563878c503bb65c64ea038e99e8a0052d2455b6df0efb7588771ca
title: How Ad Products and Services are Represented in Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_configure_ad_placement_products_representation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_products_representation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4384599ddfaa4857dae2d650a17789cbbbcbf818f09749d121fa99a6365d3324
description: Publishers can leverage power of Product Catalog Management to manage their complete ad product portfolio and service offerings in Salesforce. Ad sales admin can classify the publisher's offerings using catalogs and categories. They can also create product bundles and configure attributes that are shared by multiple ad products and services.
products:
  - Media
release: "264"
---
# How Ad Products and Services are Represented in Advertising Sales Management

Publishers can leverage power of Product Catalog Management to manage their complete ad product portfolio and service offerings in Salesforce. Ad sales admin can classify the publisher's offerings using catalogs and categories. They can also create product bundles and configure attributes that are shared by multiple ad products and services.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## How Publisher's Ad Products are Represented in Advertising Sales Management

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50126e66">Business Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50126e69">Example</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50126e72">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d50126e66 ">A publisher wants to create a catalog for the ad products that it offers to
              advertisers and agencies.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d50126e69 ">Gotham Media has distinct catalogs of the ad products that it offers for its
              website and app.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d50126e72 ">Create Catalog records for each ad product catalog.</td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d50126e66 ">A publisher wants to group similar ad products together.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d50126e69 ">Gotham Media offers several types of banners on its website.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d50126e72 ">Create Category records for each ad product category.</td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d50126e66 ">A publisher has multiple ad products that share similar attributes.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d50126e69 ">Gotham Media offers pre-roll videos as an ad product and pre-roll videos have
              an attribute to indicate whether viewers can skip the pre-roll ad.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d50126e72 ">Create Attribute Definition records for each attribute and create related
              Attribute Picklist and Attribute Picklist Value records if attributes have multiple
              options such as CPM and CPC for ad product rate type. </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d50126e66 ">Media planners of a publisher often need to create ad product offerings based
              on market trends and advertiser requirements.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d50126e69 ">Gotham Media offers various types of ad products offerings on their website and
              media planners often create display offerings based on website design
              changes.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d50126e72 ">Create Product Classification records for each ad product template that can be
              used to create similar ad products.</td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d50126e66 ">A publisher wants to add their complete ad product offerings for media planners
              and sales reps to use in their media proposals and media plans.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d50126e69 ">Gotham Media has a large portfolio of ad products that it wants to manage in
              Salesforce.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d50126e72 ">
              <p>Create these two types of Product records:</p>
              <ul>
                <li>Simple: A single ad product that is offered to advertisers and agencies.</li>

                <li>Bundle: A bouquet of ad products that's offered as a collection to advertisers
                  and agencies. For example, Gotham Media offers a product bundle that consist of
                  pre-roll and post-roll videos.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d50126e66 ">A publisher wants to differentiate ad products based on their media
              type.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d50126e69 ">Gotham Media serves digital types ads on their website and on their
              apps.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d50126e72 ">Select Digital as the value of Product Family field in the Product records for
              ad products.</td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d50126e66 ">A publisher has a set of rules that decide which attributes and attribute
              values are eligible for products and services.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d50126e69 ">Gotham Media has rules such as videos that are 30 seconds or less can't be
              skipped and the size must be selected for the banners.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d50126e72 ">Design product configuration rules for product classifications, simple
              products, and bundled products.</td>

          </tr>
        </tbody>
      </table>

## How Publisher's Services are Represented in Advertising Sales Management

Publishers offers services such as production management, creative management, and performance analytics to advertisers and agencies. Each of the services offered by the publisher are modeled as products in Salesforce. If a service is tied to a specific ad space, then you can associate the ad space with the service's Product record.