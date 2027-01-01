---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8949a967f4ce1b2b635afde17f9ffaff279890593bb7d9a59067ae9b4ea9a1f
title: Reference UI OmniScript Flow for Customer Acqusition Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_reference_ui_omniscript_flow_for_energyutilities_290004.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_reference_ui_omniscript_flow_for_energyutilities_290004.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 601e8c96bf02a64569f069e207bc1262eecf3539a675fffbde1863857007e18a
description: The reference UI integrates all the application components which work together to provide the Customer Acquisition Management application functionality.
products:
  - Energy and Utilities
release: "264"
---
# Reference UI OmniScript Flow for Customer Acqusition Management

The reference UI integrates all the application components which work together to provide the Customer Acquisition Management application functionality.

The UI OmniScript VEEDigitalOrder brings together an array of Salesforce technologies such as FlexCards, VIPs, Caching, and DC APIs, which work collectively in the background to provide a state-of-the-art user experience to the end-user.

Learn more about how OmniScript uses each of these components:

## Community Site

The Customer Acquisition Management application is deployed on the community site. The site has two pages:

- Home - Embeds the FlexCard VEEConsumerLandingScreen. In is the landing page of the application.
- lwcos - Embeds the OmniScript VEEDigitalOrder.

## Get Details

This step collects information from the user. The user enters the distribution region, service point, eligibility criteria, and consumption. The OmniScript processes this information in the background to fetch the applicable offers based on input combinations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Integration Procedures and FlexCards for Get Details">
          <colgroup>
            <col>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102481e121">
                <p style="margin-bottom:0;">Integration Procedures</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102481e127">
                <p style="margin-bottom:0;">FlexCards</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102481e133">
                <p style="margin-bottom:0;">Description</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Integration Procedures" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e121 ">
                <p style="margin-bottom:0;">VEE_DigitalFetchRegions</p>
              </td>

              <td data-label="FlexCards" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e127 ">

              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e133 ">
                <p style="margin-bottom:0;">Fetches the distribution region values from the Enterprise
                  Product Catalog. This Integration Procedure is called before the Get
                  Details screen is rendered to display the supported distribution
                  regions.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Integration Procedures" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e121 ">

              </td>

              <td data-label="FlexCards" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e127 ">
                <p style="margin-bottom:0;">VEEElectricityConsumptionInfo</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e133 ">
                <p style="margin-bottom:0;">Displays the electricity consumption information text based on
                  the values entered by the user manually or using a
                  slider.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Integration Procedures" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e121 ">

              </td>

              <td data-label="FlexCards" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e127 ">
                <p style="margin-bottom:0;">VEEGasConsumptionInfo</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e133 ">
                <p style="margin-bottom:0;">Displays the gas consumption information text based on the
                  values entered by the user manually or using the slider.</p>
              </td>

            </tr>
          </tbody>
        </table>

## Show Offers

Displays all the valid commodity offer plans in this step. Users select one product from the available commodity offers.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Integration Procedures and FlexCards for Show Offers">
          <colgroup>
            <col>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102481e237">
                <p style="margin-bottom:0;">Integration Procedures</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102481e243">
                <p style="margin-bottom:0;">FlexCards</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102481e249">
                <p style="margin-bottom:0;">Description</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Integration Procedures" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e237 ">
                <p style="margin-bottom:0;">VEE_DigitalGetBasket</p>
              </td>

              <td data-label="FlexCards" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e243 ">

              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e249 ">
                <p style="margin-bottom:0;">Fetches the valid offers based on the user input in Get
                  Details step.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Integration Procedures" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e237 ">
                <p style="margin-bottom:0;">VEE_DigitalCalculateBasketTotal</p>
              </td>

              <td data-label="FlexCards" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e243 ">

              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e249 ">
                <p style="margin-bottom:0;">Generates the total price of the product.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Integration Procedures" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e237 ">

              </td>

              <td data-label="FlexCards" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e243 ">
                <p style="margin-bottom:0;">VEEConsumerOfferDetails</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e249 ">
                <p style="margin-bottom:0;">Displays each of the offers and the pricing calculation
                  fetched by Integration Procedures VEE_DigitalGetBasket and
                  VEE_DigitalCalculateBasketTotal.</p>
              </td>

            </tr>
          </tbody>
        </table>

## Show Add-On Offers

Displays all the valid non-commodity add-on offer plans. Users can select multiple add-on offers.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Integration Procedures and FlexCards for Show Add-On
                          Offers">
          <colgroup>
            <col>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102481e352">
                <p style="margin-bottom:0;">Integration Procedures</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102481e358">
                <p style="margin-bottom:0;">FlexCards</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102481e364">
                <p style="margin-bottom:0;">Description</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Integration Procedures" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e352 ">
                <p style="margin-bottom:0;">VEE_DigitalGetAddons</p>
              </td>

              <td data-label="FlexCards" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e358 ">

              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e364 ">
                <p style="margin-bottom:0;">Fetches the add-on offers available to the user. This
                  Integration Procedure is called before the Show Add-On Offers page
                  is rendered.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Integration Procedures" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e352 ">

              </td>

              <td data-label="FlexCards" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e358 ">
                <p style="margin-bottom:0;">VEEConsumerSelectedCommodityOfferDetails</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e364 ">
                <p style="margin-bottom:0;">Displays the summary of the commodity offers selected in the
                  previous step Show Offers</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Integration Procedures" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e352 ">

              </td>

              <td data-label="FlexCards" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e358 ">
                <p style="margin-bottom:0;">VEEConsumerFAQ</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e364 ">
                <p style="margin-bottom:0;">Displays the FAQs related to the offers.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Integration Procedures" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e352 ">

              </td>

              <td data-label="FlexCards" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e358 ">
                <p style="margin-bottom:0;">VEEConsumerTestimonial</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e364 ">
                <p style="margin-bottom:0;">Displays the consumer testimonials.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Integration Procedures" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e352 ">

              </td>

              <td data-label="FlexCards" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e358 ">
                <p style="margin-bottom:0;">VEEConsumerAddOnOfferDetails</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e364 ">
                <p style="margin-bottom:0;">Displays the consumer add-on offers available to the
                  user.</p>
              </td>

            </tr>
          </tbody>
        </table>

## Enroll

Displays the cart summary, and users enter their details to start the account and order creation process.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Integration Procedures and FlexCards for Enroll">
          <colgroup>
            <col>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102481e504">
                <p style="margin-bottom:0;">Integration Procedures</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102481e510">
                <p style="margin-bottom:0;">FlexCards</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102481e516">
                <p style="margin-bottom:0;">Description</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Integration Procedures" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e504 ">
                <p style="margin-bottom:0;">VEE_DigitalCreateAccountAndCart</p>
              </td>

              <td data-label="FlexCards" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e510 ">

              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e516 ">
                <p style="margin-bottom:0;">Starts the customer account and draft order creation
                  process.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Integration Procedures" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e504 ">
                <p style="margin-bottom:0;">VIPCreateEnergySobjects</p>
              </td>

              <td data-label="FlexCards" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e510 ">

              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e516 ">
                <p style="margin-bottom:0;">Creates the key salesforce objects in the backend such as
                  accounts, premise, service point, and then activates the
                  order.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Integration Procedures" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e504 ">

              </td>

              <td data-label="FlexCards" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e510 ">
                <p style="margin-bottom:0;">VEEConsumerCartCommodityOffer</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e516 ">
                <p style="margin-bottom:0;">Displays the summary of the selected commodity
                  offers.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Integration Procedures" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e504 ">

              </td>

              <td data-label="FlexCards" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e510 ">
                <p style="margin-bottom:0;">VEEConsumerCartAddOnOffers</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e516 ">
                <p style="margin-bottom:0;">Displays the summary of the selected add-on
                  offers.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Integration Procedures" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e504 ">

              </td>

              <td data-label="FlexCards" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e510 ">
                <p style="margin-bottom:0;">VEEConsumerOrderTotalSummary</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102481e516 ">
                <p style="margin-bottom:0;">Displays the total order summary.</p>
              </td>

            </tr>
          </tbody>
        </table>

## Confirmation

Displays the order number if the order creation process was successful.