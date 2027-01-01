---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb9631e447b798f4a6587d7c6120cbdcc4a55a211f9e8fb1754a5b6388358454
title: Map Business Requirements to Advertising Sales Management Capabilities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_learn_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_learn_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95666fa3cbfc477c26c1ac7d96223cbd837f63795740c264466939705a1d6737
description: Most publishers that serve advertisements follow some standard industry processes but each has their unique processes and process variations. Discover how publishers can map their business requirements to Advertising Sales Management features and leverage the flexibility of Advertising Sales Management and Salesforce Platform to do more.
products:
  - Media
release: "264"
---
# Map Business Requirements to Advertising Sales Management Capabilities

Most publishers that serve advertisements follow some standard industry processes but each has their unique processes and process variations. Discover how publishers can map their business requirements to Advertising Sales Management features and leverage the flexibility of Advertising Sales Management and Salesforce Platform to do more.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Customization and Integration Features

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99406e67">Business Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99406e70">Features to Use</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99406e73">Resource</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e67 ">Make sure that company-specific fields, actions, and ad placement configuration
              options are available on media plans.</td>

            <td data-label="Features to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e70 ">Use Ad Availability View Configuration records to decide which custom elements
              that are unique to your company's implementation are available on media
              plans.</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e73 "><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_availability_config.htm&amp;release=264.0.0&amp;type=5" title="The Media Plan and Proposal Configuration setting adds a list of Ad Availability View Configuration records in Salesforce. Ad Availability View Configuration records drive the configuration of the different pages, components, tabs, modals, and buttons that media planners and sales reps interact with when configuring media plans and media proposals. Admins can edit the records to decide what media planners and sales reps can interact with. Or, admins can create records based on what they want media planners and sales reps to view or engage with based on the company's requirements.">Media Proposal and Plan Customizations with Ad Availability View
                Configuration</a></td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e67 ">Use a set of preconfigured ad product and media plan rules decide which actions
              and configuration options are available on media plans.</td>

            <td data-label="Features to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e70 ">Use decision tables to set up rules that govern which quick actions, and Line
              Item Configuration panel tabs and tab fields are available for ad placements in
              media plans.</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e73 "><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_decision_table.htm&amp;release=264.0.0&amp;type=5" title="Advertising Sales Management provides a reference implementation for how admins can use decision tables to control two aspects of the ad placements in media plans that media planners and sales reps are working on and ad operations specialists have created for amended orders. First, decision tables decide which quick actions are available for ad placements on the Ad Placement table in media plans and which tabs are available on the Line Item Configuration panel that are available for ad placements. Second, decision tables decide the settings of the Line Item tab on the Line Item Configuration panel for ad placements in media plans. The controls of what to display are completely dependent on the media plan's configuration and ad placement's inherited product configuration such as product family, product type, and whether products are configurable during sale.">Media Plan Customizations with Decision Tables</a></td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e67 ">Run company-specific processes before and after media planners make changes to
              media plans.</td>

            <td data-label="Features to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e70 ">Use Salesforce Flows to run processes before and after changes that media
              planners make to ad placement configurations are saved.</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e73 "><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_flow.htm&amp;release=264.0.0&amp;type=5" title="Admins can configure flows to design tasks that are unique to the company's workflow for managing additions and changes to media plans. Admins can configure flows for two scenarios: to execute processes before additions or changes to media plans are saved and to execute processes before additions or changes to media plans are saved. For example, admins can create a flow that ensures that the discounts offered on an ad placement aren't beyond the preapproved threshholds. Also, admins can create a flow that informs the media planners or sales reps about the possible next steps after their changes are saved.">Media Plan Customizations with Salesforce Flows</a></td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e67 ">Make sure that some of the ad placement configuration options are dependent on
              one another.</td>

            <td data-label="Features to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e70 ">Use a Lightning Message Service channel to configure a process that send
              information back to media plans about the supported values for dependent fields
              based on the field value that the dependent field relies on.</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e73 "><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_message_service_dependent_field.htm&amp;release=264.0.0&amp;type=5" title="The lightning__MediaASM_ConfigurationDependentFieldResponseNotification message channel along with an Ad Availability View Configuration record enables you to implement a process to decide value of dependent fields on the Line Item tab of the Line Item Configuration panel of media plans based on the value of the fields that the dependent field is relies on.">Dependent Field Configuration with Messaging Channel</a></td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e67 ">Make sure media plans display the latest information after behind-the-scenes
              processes that impact media plans are executed.</td>

            <td data-label="Features to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e70 ">Use a Lightning Message Service channel to refresh media plans after
              behind-the-scenes processes are complete.</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e73 "><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_message_service_other.htm&amp;release=264.0.0&amp;type=5" title="Admins can configure a message channel to refresh the information available in media plans whenever custom scheduled processes or asynchronous processes make changes to the information related to media plans. For each ad placement of media plans, a set of quick actions are available by default. Admins can add a custom quick action that invokes a message channel.">Ad Placement Table Refesh and Quick Action Execution with Message
                Channels</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e67 ">Make sure advertisement campaign orders from Salesforce are synced in the
              company's external ad server.</td>

            <td data-label="Features to Use" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d99406e70 ">Use any one of the preconfigured integration options to send and
              get data from external ad servers.</td>

            <td data-label="Resource" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d99406e73 "><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_explore.htm&amp;release=264.0.0&amp;type=5" title="System integrators can choose how they want to integrate external systems with Salesforce and make callouts to the external systems of the publisher's ad sales business. Before configuring the integrations, system integrations must decide their integration route.">Explore Advertising Sales Management Integration
                Options</a></td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e67 ">Make sure media planners have the latest ad placement availability information
              from external ad servers while working on media plans.</td>

          </tr>
        </tbody>
      </table>

## Media Property and Product Management Features

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99406e210">Business Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99406e213">Features to Use</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99406e216">Resource</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e210 ">Make sure media properties of the publisher that serve advertisements and the
              various advertisement-related media property attributes are available in Salesforce
              to help media planners comprehensive media plans</td>

            <td data-label="Features to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e213 ">Use media channels, ad space specifications, and ad space creative sizes to
              define the different advertisement-specific attributes of your company's media
              properties.</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e216 "><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_properties.htm&amp;release=264.0.0&amp;type=5" title="Familiarize yourself with how media properties are represented in Advertising Sales Management and how you can create records to manage your company's media properties, ad spaces, and creatives in Salesforce.">Media Properties in Advertising Sales Management</a></td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e210 ">Make sure media planners have easy and structured access to all the ad products
              and services that are in the publisher's portfolio when creating media
              plans.</td>

            <td data-label="Features to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e213 ">Use Product Catalog Management features to define a nuanced product portfolio
              with simple and bundled products.</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e216 "><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_products.htm&amp;release=264.0.0&amp;type=5" title="Familiarize yourself with how ad products of your company are represented in Salesforce and how you can create records to manage products and their pricing in Salesforce.">Ad Products and Services in Advertising Sales
                Management</a></td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e210 ">Make sure media planners can view and select only relevant attributes and
              attribute values for ad placements.</td>

            <td data-label="Features to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e213 ">Use Product Configurator features to create attribute rules for simple and
              bundled products.</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e216 "><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_products_rules.htm&amp;release=264.0.0&amp;type=5" title="Add product configuration rules that automatically decide which attributes and attribute values are eligible for ad products and services. You can design attribute rules in the Standard Configurator for simple products, bundled products, and product classifications. When a media planner and sales reps configure attributes for ad placements in media plans, the attribute rules automatically display only the revelant attributes and attribute values.">Design Attribute Rules for Ad Products and Services</a></td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e210 ">Make sure that the latest ad product and service prices are available to media
              planners when creating media plans.</td>

            <td data-label="Features to Use" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d99406e213 ">Use Salesforce Pricing features to configure industry-standard
              pricing model, list ad product and service prices, and configure price-impacting
              attributes.</td>

            <td data-label="Resource" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d99406e216 "><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_pricing.htm&amp;release=264.0.0&amp;type=5" title="Manage your complete product pricing strategy with Salesforce Pricing. You can list the prices of all your products and design discounting rules.">Price Your Product Portfolio in Advertising Sales Management</a></td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e210 ">Make sure that ad product attribute-driven discounts are automatically applied
              to ad placements after media planners set the attribute values in media
              plans</td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e210 ">Offer discounts on ad placements in media plans based on ad space, creative
              size, or targeting criteria.</td>

            <td data-label="Features to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e213 ">Use decision tables and Salesforce Pricing features to set up an automated
              process that calculates price adjustments for ad placements based on their related
              ad spaces, creative sizes, and targeting criteria.</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e216 "><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_pricing_dt.htm&amp;release=264.0.0&amp;type=5" title="Admins can configure decision tables that decide the discounts that are applicable for ad placements in a media plan based on the attributes of the ad placements. The pricing procedure of your ad sales business uses the decision tables to calculate the price of ad placements after considering the applicable discounts. Advertising Sales Management supports discounting based on ad placement attributes such as ad spaces, creative sizes, and targeting values.">Configure Decision Tables and Pricing Procedure for Ad Placement
                Attribute-Based Discounts (Example)</a></td>

          </tr>
        </tbody>
      </table>

## Audience Targeting Features

  
| Business Requirement | Features to Use | Resource |
| --- | --- | --- |
| Offer advertisers and agencies audience targeting options that are multidimensional as well as granular. | Use ad target categories, ad target category segments, and ad target segment values to create the different targeting options your company wants to offer advertisers and agencies. | [Configure Targeting Options in Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_targeting_create.htm&release=264.0.0&type=5 "The ad sales admin adds the targeting categories, segments, and segment values that media planners and sales reps use to design their targeting criteria for ad placements in media plans and media proposals. The ad sales admin configures targeting options based on the requirements of various advertisers and agencies that the publisher works with.") |
| Make sure media planners can only use targeting options that are relevant for the most common advertisement campaign requirements and resonate with advertisers and agencies. | Use ad available target segments and ad available target segment values to decide which targeting options are available for media planners to use in proposals and media plans. | [Make Targeting Options Available for Media Planners and Sales Reps in Ad Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_targeting_create_availability.htm&release=264.0.0&type=5 "After the ad sales admin configure all the targeting options that the publisher has, the ad sales admin must only make available the segments and segment values that are relevant for media planners and sales reps to select in their media plans and proposals. The ability to make specific segments available ensures that ad sales admins can remove segments and values that become irrelevant after a period or were only available for a specific purpose. For example, segments related to operating systems can consists of values that are no longer relevant. Or, segments related to holiday shopping trends can be made available during the period when media planners and sales reps work on media proposals or media plans targeted towards the holiday season.") |
| Configure preset targeting criteria that's available for all media plan ad placements with a specific ad product or with ad products created from a specific product classification. | Use ad product default target values to configure preset targeting criteria for products and product classifications. | [Preset Targeting Values for Products and Product Classifications in Ad Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_targeting_create_product.htm&release=264.0.0&type=5 "Out of all the targeting values that an ad sales admin configures, a few values can be specific to a set of ad products or services. Ad sales admins can associate specific targeting values to their related media types, ad products or product classifications, and decide the preset targeting criteria. When a media planner or a sales rep adds an ad product to their media plan, the preset targeting criteria are automatically added for the ad product in the media plan. For example, the ad product for pre-roll videos can be associated with Interest segment values, such as gaming, cooking, or travel.") |

## Advertisement Campaign Lifecycle Features

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99406e421">Business Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99406e424">Features to Use</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99406e427">Resource</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e421 ">Manage information about advertisers and agencies, and their points of
              contact.</td>

            <td data-label="Features to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e424 ">Use accounts and contacts to manage advertiser and agency information and use
              party role relationships relate advertisers with agencies.</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e427 "><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_relationship.htm&amp;release=264.0.0&amp;type=5" title="Advertising Sales Management makes it easy for publishers to manage information about the advertisers and agencies they work with. Sales reps can map the relationships between agencies and the advertisers they work with. Sales reps can also list the contacts of the advertisers and agencies they engage with.">Manage Advertiser and Agency Relationships in Advertising Sales
                Management</a></td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e421 ">Respond to request for proposals (RFPs) with detailed proposals and present
              proposals to advertisers and agencies with visual presentations.</td>

            <td data-label="Features to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e424 ">Use the Proposal Builder to create proposals and use Omnistudio Document
              Generate to generate pitch deck from proposals.</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e427 "><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_proposal.htm&amp;release=264.0.0&amp;type=5" title="After sales reps collate information about advertisement campaigns from the request for proposals (RFPs) shared by advertisers and agencies, sales reps can create proposals based on campaign requirements. Proposals are strategic documents that enable sales reps to showcase how the publisher is planning to meet campaign requirements. Depending on campaign objectives, sales reps can create multiple proposals that represent the different ways in which the publisher can meet the campaign objectives. When proposals are ready, sales reps can generate pitch decks for the proposals. Pitch decks are visual presentation that sales reps use to communicate the publisher's suggested strategy for accomplishing the goals of the campaign.">Manage
                Proposals for Advertisement Campaigns in Advertising Sales
                Management</a></td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e421 ">Create detailed media plans with ad placements that are tailored to the
              requirements of the advertiser or agency.</td>

            <td data-label="Features to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e424 ">Use the various options that are available on a media plan to add ad placements
              and services to media plans and to configure ad placements based on campaign
              requirements.</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e427 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_plan_explore.htm&amp;release=264.0.0&amp;type=5" title="While configuring a media plan and its ad placements, the media planner has a variety of options available to them. Media planners must understand how to work with media plans in Advertising Sales Management before they go ahead and configure their media plans.">Explore Media Plans</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_plan_panel_explore.htm&amp;release=264.0.0&amp;type=5" title="The Line Item Configuration panel in a media plan enables media planners to manage the configuration of ad placements and services that are part of the media plan. The panel consists of a set of tabs such as Line Item Details, Delivery, and Attribute. Each tab enables the media planner to configure a specific aspect of ad placements and services.">Explore Line Item Configuration Panel in Media Plans</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e421 ">Make changes to media plans in bulk and replicate similar or successful media
              plans.</td>

            <td data-label="Features to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e424 ">Use a set of bulk actions and quick actions that are available on media plans
              to easily configure media plans and get them ready for approvals.</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e427 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_plan_grid_buttons.htm&amp;release=264.0.0&amp;type=5" title="Media planners can use a set of bulk actions to easily accomplish frequently performed tasks for multiple ad placements in a media plan.">Explore Bulk Actions for Ad Placements in Media
                    Plans</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_plan_actions.htm&amp;release=264.0.0&amp;type=5" title="Media planners can use a set of quick actions to create reusable media plan templates and easily replicate existing media plans.">Explore Media Plan Quick Actions in Advertising Sales Management</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e421 ">Send media plans for internal approvals.</td>

            <td data-label="Features to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e424 ">Use Advanced Approvals to send media plans to internal teams such as legal and
              finance for approvals.</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e427 "><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_additional_approval.htm&amp;release=264.0.0&amp;type=5" title="Admins can utilize the capabilities of Advanced Approvals to automate the process of managing internal approvals for media plans from departments such as the finance team or the legal team.">Advanced Approvals for Your Advertising Sales
                Business</a></td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e421 ">Generate contracts and send them to advertisers and agencies for approval and
              sign-off.</td>

            <td data-label="Features to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e424 ">Use Salesforce Contracts to generate and send media plan contracts to
              advertisers and agencies.</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e427 "><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_additional_contracts.htm&amp;release=264.0.0&amp;type=5" title="Admins can set up Salesforce Contracts to enable sales reps to manage the end-to-end lifecycle of transactional contracts for media plans between the your company and advertisers or agencies.">Salesforce Contracts for Your Advertising Sales
                Business</a></td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e421 ">Document the commitments that you make to advertisers and agencies as part of
              an advertisement campaign</td>

            <td data-label="Features to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e424 ">Convert media plans into orders and activate the order after the advertisement
              campaign terms and commitments are finalized.</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e427 "><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_orders.htm&amp;release=264.0.0&amp;type=5" title="After media plans are approved internally and signed off by advertisers or agencies, media planners and sales reps can create orders for the media plans and activate the orders. After orders are activated, the ad operations specialists can amend orders to change ad placement configurations such as impressions, targeting, and creative sizes.">Manage
                Orders for Advertisement Campaigns in Advertising Sales Management</a></td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e421 ">Amend orders based on various factors such as campaign performance and
              advertiser feedback.</td>

            <td data-label="Features to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e424 ">Create media plans for order amendments and make the necessary adjustments in
              the new media plan.</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e427 "><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_orders_amend.htm&amp;release=264.0.0&amp;type=5" title="After sales reps or media planners activate an advertisement campaign order, ad operations specialists can make changes to preflight or in-flight orders.">Order Amendment in Advertising Sales Management</a></td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e421 ">Enable external users to view or create advertisement campaigns and media
              plans.</td>

            <td data-label="Features to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e424 ">Use Experience Cloud to build sites where external users can view or create
              advertisement campaigns and media plans. </td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d99406e427 "><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_additional_experience.htm&amp;release=264.0.0&amp;type=5" title="Admins can set up Experience Cloud sites for external collaborators, such as an advertiser's marketing team or an agency's media buyers, to create or view advertisement campaigns and media plans. Based on the publisher's requirements, the admin can either provide external users access to create and edit campaigns and media plans, or limit access to to only view campaigns and media plans.">Experience Cloud for Your Advertising Sales Business</a></td>

          </tr>
        </tbody>
      </table>