---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dafa54c96e8719174edbd1171e07b305cf8188fd9daa7eb555fb98914f31872e
title: Advertising Sales Management Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_learn_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_learn_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96998f33c23741c986310e73cf1dec6fbac14f9363240e2b4d5b8814c8d0bf9a
description: The Advertising Sales Management data model includes objects and fields that publishers can use to store and manage information about their ad sales business such as advertisers and agencies, ad placements, ad placement targeting criteria, media plans, and the ad sales lifecycle. The data model is built with industry-wide best practices, and you can adapt and extend the data model to meet your company’s unique needs.
products:
  - Media
release: "264"
---
# Advertising Sales Management Data Model

The Advertising Sales Management data model includes objects and fields that publishers can use to store and manage information about their ad sales business such as advertisers and agencies, ad placements, ad placement targeting criteria, media plans, and the ad sales lifecycle. The data model is built with industry-wide best practices, and you can adapt and extend the data model to meet your company’s unique needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

[Customer and Ad Server](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_learn_data_model.htm&release=264.0.0&type=5 "Use these objects to store information about advertisers, agencies, and the publisher's external ad servers.") | [Product and Pricing](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_learn_data_model.htm&release=264.0.0&type=5 "Use these objects to store information about the publisher's product portfolio, pricing strategy, media properties, and targeting options.") | [Media Property](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_learn_data_model.htm&release=264.0.0&type=5) | [Targeting Options](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_learn_data_model.htm&release=264.0.0&type=5) | [Opportunity](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_learn_data_model.htm&release=264.0.0&type=5) | [Quote](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_learn_data_model.htm&release=264.0.0&type=5) | [Order](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_learn_data_model.htm&release=264.0.0&type=5) | [Example](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_learn_data_model.htm&release=264.0.0&type=5 "Review this high-level overview of how some of the key objects in Salesforce help publishers manage their ad sales business information.")

## Customer and Ad Server Data Model

Use these objects to store information about advertisers, agencies, and the publisher's external ad servers.

![Customer and ad server data model.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/ad_sales_management/media_customer_data_model.png)

Account

Stores information about an advertiser, an agency, or a brand of the advertiser.

Contact

Stores information about a point of contact from the advertiser or agency that the publisher services.

Party Role Relationship

Stores information about a relationship between two accounts. For example, the client-agency relationship between advertisers and the agencies that they employed.

Account Account Relationship

Stores information about the relationship between two accounts. For example, the relationship between the accounts of an advertiser and the agency that they have employed.

Ad Server

Stores information about an external ad server that the publisher uses to manage advertisement inventory and serve advertisements.

Ad Server Account

Stores information connecting an external ad server with the account of the advertiser, agency, or brand that the ad server serves advertisements for.

Ad Server Account Contact

Stores information connecting an ad server account with a contact.

Ad Server User

Stores information connecting an ad server with an employee of the publisher who has access to the ad server.

## Product and Pricing, Media Property, and Targeting Data Models

Use these objects to store information about the publisher's product portfolio, pricing strategy, media properties, and targeting options.

### Product and Pricing

![Ad placement data model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/ad_sales_management/media_ad_placement_data_model.png)

Catalog

Stores information about a catalog that represents a collection of similar ad products. For example, Website is a catalog that contains the collection of ad placements that are served on websites.

Category

Stores information about a category that organizes ad placements in a catalog into logical groups and subgroups. For example, Banner is a category that's part of the Website catalog.

Product

Stores information about a simple or bundled ad product, or a service. For example, skyscrapper is an ad product that's part of the Banner category and production charges is a service type product.

Product Classification

Stores information about an ad product template that's used to create ad products that share similar attributes. For example, a product classification can be used to create video ad products that share similar attributes.

Product Attribute Definition

Stores information about an attribute that are shared between ad products. For example, Is Skippable can be an attribute that's shared between video ad products.

Price Book

Stores information about a price book that contains the pricing of all ad products and services.

Price Book Entry

Stores information about the price of an ad product or service.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note The publisher can leverage robust Product Catalog Management and Salesforce Pricing data models to design nuanced product portfolio and pricing strategies. See [Product Catalog Management](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/pcm_overview.htm) and [Salesforce Pricing Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/pricing_std_objects_parent.htm) in Revenue Cloud Developer Guide.

### Media Property

![Ad placement attribute data model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/ad_sales_management/media_ad_placement_attribute_data_model.png)

Media Channel

Stores information about a media property on which the publisher serves advertisements. For example, a website that's run by a publisher can be a media channel.

Ad Space Specification

Stores information about a location in a media channel where the advertisements are served. For example, home page banner can be an ad space on a website.

Ad Creative Size Type

Stores information about the dimensions of an creative that's served within an ad space. For example, a creative for a home page banner ad space can be sized 160 by 600 pixels.

Ad Space Creative Size Type

Stores information connecting an ad creative with the ad space specification that the creative belongs to.

Ad Space Spec Product

Stores information connecting an ad product with an ad space where the ad product can be served.

### Targeting Options

![Ad placement targeting criteria data model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/ad_sales_management/media_ad_placement_targeting_data_model.png)

Ad Target Category

Stores information about a high-level category for audience targeting segments. For example, Geography is a targeting category.

Ad Target Category Segment

Stores information about a segment in a targeting category. For example, States is a segment in the Geography targeting category.

Ad Target Segment Value

Stores information about a value of a targeting segment. For example, Texas is a value of the States segment.

Ad Available Target Segment

Stores information about a targeting segment that's available for media planners to select in their media plans and proposals.

Ad Available Target Segment Value

Stores information about a targeting value that's available for media planners to select in their media plans and proposals.

Ad Product Default Target Value

Stores information connecting an ad product with a targeting value that's preset for ad placements associated with the ad product in media plans.

## Advertisement Campaign Lifecycle Data Model

Use these objects to store information about advertisements campaigns across sales lifecycle stages as part of proposals, media plans, and orders.

### Opportunity

![Ad sales opportunity data model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/ad_sales_management/media_ad_sales_opportunity_data_model.png)

Opportunity

Stores information about an advertisment campaign for which an advertiser or agency has sent a request for proposal (RFP) to the publisher.

Ad Opportunity

Stores information ad sales-specific information about an advertisement campaign such as media type and deal type, and campaign period.

Ad Opportunity Product

Stores information connecting an ad opportunity and an ad product that the advertiser or agency is interested in.

### Quote

![Ad sales quote data model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/ad_sales_management/media_ad_sales_quote_data_model.png)

Quote

Stores information about a quote that the media planner prepares for an opportunity.

Ad Quote

Stores information about a media plan or proposal that the media planner prepares for an opportunity.

Ad Quote Line

Stores information about an ad placement that the media planner includes in a media plan or proposal.

Ad Quote Line Delivery Frequency

Stores information about the proposed frequency at which a media plan's ad placement is to be served.

Ad Quote Line Delivery Schedule

Stores information about the proposed period and the days of the week when a media plan's ad placement is to be served.

Ad Quote Line Hiatus

Stores information about the dates on which the ad placement isn't served on the media channel during the delivery period.

Ad Quote Line Ad Space Spec

Stores information connecting a media plan's ad placement with the media channel location where the ad placement is proposed to be served.

Ad Quote Line Creative Size type

Stores information connecting a media plan's ad placement to the proposed creative size type that decides the dimension of the ad placement when served.

Ad Quote Line Target Value

Stores information about a targeting value that decides who a media plan's ad placement is proposed to be served to.

Ad Quote Line Target Expression

Stores information about a proposed expression-based targeting criteria of a media plan's ad placement.

Ad Target Template

Stores information about a reusable targeting template that's used by media planners to apply a specific targeting criteria to similar ad placements across multiple media plans.

Ad Target Template Value

Stores information about a targeting value that's part of an ad target template.

### Order

![Ad order item data model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/ad_sales_management/media_ad_sales_order_data_model.png)

Order

Stores information about an advertisement campaign order that the publisher has committed to serving for an advertiser or an agency.

Ad Order Item

Stores information about an ad placement that's part of the advertisement campaign order.

Ad Order Item Delivery Frequency

Stores information about the frequency at which an ad placement is served.

Ad Order Item Delivery Schedule

Stores information about the period and the days of the week when an ad placement is served.

Ad Order Line Hiatus

Stores information about the dates on which an ad placement isn't served on the media channel during the delivery period.

Ad Order Item Ad Space Spec

Stores information connecting an ad placement with the media channel location where the ad placement is served.

Ad Order Item Creative Size type

Stores information connecting an ad placement to the creative size type that decides the dimension of the ad placement on the media channel.

Ad Order Line Target Value

Stores information about a targeting value that decides who an ad placement is served to.

Ad Order Line Target Expression

Stores information about a expression-based targeting criteria that decides who an ad placement is served to.

## Mapping Objects with Publisher Data in Advertising Sales Management (Example)

Review this high-level overview of how some of the key objects in Salesforce help publishers manage their ad sales business information.

In this example, we look at how Gotham Media manages ad sales business information across objects in Salesforce:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30016e796">Business Information</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30016e799">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30016e802">Example</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Business Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e796 ">Advertiser and agency </td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e799 ">Account</td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e802 ">
                  <ul>
                    <li>Advertiser:<ul>
                        <li>Account name: Cloud Kicks</li>

                        <li>Account type: Advertiser</li>

                      </ul>
                    </li>

                    <li>Agency:<ul>
                        <li>Account name: Creative Fusion</li>

                        <li>Account type: Agency</li>

                      </ul>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Business Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e796 ">Advertiser and agency contact</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e799 ">Contacts</td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e802 ">
                  <p>Cloud Kicks contact:</p>
                  <ul>
                    <li>Contact name: Candace Evans</li>

                    <li>Related account: Cloud Kicks</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Business Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e796 ">Media properties</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e799 ">Media Channel</td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e802 ">
                  <ul>
                    <li>Website</li>

                    <li>App</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Business Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e796 ">Media property attributes specific to advertisements</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e799 ">Ad Space Specification and Ad Creative Size Type</td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e802 ">
                  <ul>
                    <li>Website ad spaces:<ul>
                        <li>Home page pre-roll</li>

                        <li>Sports page leaderboard</li>

                      </ul>
                    </li>

                    <li>Website creative sizes:<ul>
                        <li>160 by 600 pixels</li>

                        <li>468 by 60 pixels</li>

                      </ul>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Business Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e796 ">External ad server and media property attributes in ad server</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e799 ">Ad Server and Ad Server field in Ad Space Specification and Ad Creative Size
                  Type</td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e802 ">
                  <ul>
                    <li>Ad server: Advantage Server</li>

                    <li>Ad Server field in Ad Space Specification and Ad Creative Size Types: Advantage
                      Server</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Business Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e796 ">Ad product and service categorization</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e799 ">Catalog and Category</td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e802 ">
                  <p>Digital catalog</p>
                  <ul>
                    <li>Video category</li>

                    <li>Audio category</li>

                    <li>Banner category</li>

                    <li>Services category</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Business Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e796 ">Media types</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e799 ">Product Family picklist field in Product</td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e802 ">
                  <ul>
                    <li>Digital</li>

                    <li>Broadcast</li>

                    <li>Cable</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Business Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e796 ">Ad products and service types</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e799 ">Product Classification</td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e802 ">
                  <ul>
                    <li>Video</li>

                    <li>Audio</li>

                    <li>Banner</li>

                    <li>Services</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Business Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e796 ">Ad products and services</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e799 ">Product</td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e802 ">
                  <ul>
                    <li>Pre-roll video</li>

                    <li>Pre-roll audio</li>

                    <li>Skyscrapper</li>

                    <li>Production</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Business Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e796 ">Ad product attributes</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e799 ">Attribute Category and Attribute Definition</td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e802 ">
                  <p>Video attribute category</p>
                  <ul>
                    <li>Is Skippable</li>

                    <li>Duration</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Business Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e796 ">Pricing models</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e799 ">Attribute Definition</td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e802 ">
                  <p>Pricing Model</p>
                  <ul>
                    <li>CPM</li>

                    <li>CPC</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Business Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e796 ">Ad product and service prices</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e799 ">Price Book Entry</td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e802 ">
                  <ul>
                    <li>$10 for Pre-roll video</li>

                    <li>$7 for Pre-roll audio</li>

                    <li>$20 for Skyscrapper</li>

                    <li>$50 for Creative design</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Business Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e796 ">Audience targeting options</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e799 ">Ad Target Category, Ad Target Category Segment, and Ad Target Segment Value</td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e802 ">
                  <ul>
                    <li>Geography<ul>
                        <li>Country<ul>
                            <li>USA</li>

                            <li>Canada</li>

                          </ul>
                        </li>

                        <li>City<ul>
                            <li>New York</li>

                            <li>Texas</li>

                            <li>Toronto</li>

                            <li>Ottawa</li>

                          </ul>
                        </li>

                      </ul>
                    </li>

                    <li>Demographic<ul>
                        <li>Age Group<ul>
                            <li>15 to 34</li>

                            <li>35 to 64</li>

                            <li>64+</li>

                          </ul>
                        </li>

                        <li>Family Status<ul>
                            <li>Single</li>

                            <li>Married</li>

                            <li>Single Parent</li>

                          </ul>
                        </li>

                      </ul>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Business Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e796 ">Audience targeting availability</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e799 ">Ad Available Target Segment and Ad Available Target Segment Value</td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e802 ">
                  <ul>
                    <li>Country<ul>
                        <li>USA</li>

                      </ul>
                    </li>

                    <li>City<ul>
                        <li>New York</li>

                        <li>Texas</li>

                      </ul>
                    </li>

                    <li>Age Group<ul>
                        <li>35 to 64</li>

                        <li>64+</li>

                      </ul>
                    </li>

                    <li>Family Status<ul>
                        <li>Married</li>

                        <li>Single Parent</li>

                      </ul>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Business Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e796 ">Preset targeting criteria for ad products</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e799 ">Ad Product Default Target Value</td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d30016e802 ">
                  <p>Pre-roll audio</p>
                  <ul>
                    <li>Age Group includes 64+</li>

                    <li>Family Status excludes Single Parent</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>