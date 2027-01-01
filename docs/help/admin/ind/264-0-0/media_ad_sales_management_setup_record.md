---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37c44ffe7c8ddd216b54a4bdcd24a3027fc86cfeb158b91ae54d381be3926ade
title: Required Object Records to Work with Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58950d573747b205a7129eeb060bc622be82817c88485658a0e7305ba7eeb989
description: Media proposals and media plans are represented as quotes in Salesforce. To ensure quotes that represent media proposals open in the Proposal Builder and to ensure that media plans can be saved as templates, admins must create Sales Transaction Type records. Along with sales transaction types, admins also need to create an attribute definition that represents the ad product pricing models that Advertising Sales Management supports by default.
products:
  - Media
release: "264"
---
# Required Object Records to Work with Advertising Sales Management

Media proposals and media plans are represented as quotes in Salesforce. To ensure quotes that represent media proposals open in the Proposal Builder and to ensure that media plans can be saved as templates, admins must create Sales Transaction Type records. Along with sales transaction types, admins also need to create an attribute definition that represents the ad product pricing models that Advertising Sales Management supports by default.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Sales Transaction Type

Here are the names of the Sales Transaction Type records that you must create:

- Proposal
- Template

To learn about how you can create a sales transaction type, see [Create a Sales Transaction Type](https://help.salesforce.com/s/articleView?id=ind.qocal_customize_pricing_for_different_types_of_transactions.htm&language=en_US).

## Attribute Definition for Pricing Model

Here are the details of the attribute definition that you must create for ad product pricing model:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16521e96">Attribute Definition Configuration</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16521e99">Related Picklist</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16521e102">Related Attribute Picklist Values</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute Definition Configuration" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d16521e96 ">
              <ul>
                <li>Name: Rate Type</li>

                <li>Label: Pricing Model</li>

                <li>API Name: RateType</li>

                <li>Data Type: Picklist</li>

                <li>Code: ADS-RATE-TYPE</li>

                <li>Active: Yes</li>

              </ul>
            </td>

            <td data-label="Related Picklist" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d16521e99 ">
              <ul>
                <li>Name: RateType</li>

                <li>Data Type: Text</li>

                <li>Status: Active</li>

              </ul>
            </td>

            <td data-label="Related Attribute Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d16521e102 ">
              <ul>
                <li>Name: CPM</li>

                <li>Code: CPM</li>

                <li>Abbreviation: CPM</li>

                <li>Display Value: CPM</li>

                <li>Value: CPM</li>

                <li>Status: Active</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Related Attribute Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d16521e102 ">
              <ul>
                <li>Name: CPC</li>

                <li>Code: CPC</li>

                <li>Abbreviation: CPC</li>

                <li>Display Value: CPC</li>

                <li>Value: CPC</li>

                <li>Status: Active</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

If your company using other ad product pricing models such as CPA, then you can add a picklist value for the CPA pricing model as well. To learn how you can add the Rate Type attribute and tie it to your company's ad product pricing strategy, see [Configure Ad Product and Service Prices](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_pricing_create.htm&release=264.0.0&type=5 "Add your company's ad product pricing model and create a price book for your complete product portfolio. After you've decided on the pricing of your ad products and services, you can configure attribute-based discounts.").

## Ad Availability View Configuration Record for Pricing Model

The admin must create an Ad Availability View Configuration record to enable media planners and sales reps to select a pricing model for their ad placements in a media plan. To learn about the details of the record that must be created, see [Create Ad Availability View Configuration Record for Pricing Model](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_availability_config_add_pricing.htm&language=en_US).