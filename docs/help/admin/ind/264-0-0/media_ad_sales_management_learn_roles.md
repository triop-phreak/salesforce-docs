---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4849818c74956caa1e2ef208690b1e1db1146f7e2badc698be2d1478c3437502
title: Key Roles and Responsibilities in Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_learn_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_learn_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64c8aac0e46e3ae9b3ed9d8de6b154b4a687879f749384f7500401c5b2cbc195
description: Learn about the different user personas involved in implementing Advertising Sales Management for a publisher and for managing the publisher's ad sales business.
products:
  - Media
release: "264"
---
# Key Roles and Responsibilities in Advertising Sales Management

Learn about the different user personas involved in implementing Advertising Sales Management for a publisher and for managing the publisher's ad sales business.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Roles in Advertising Sales Management Implementation

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19720e66">Role</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19720e69">Responsibilities</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d19720e66 ">Admins</td>

            <td data-label="Responsibilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d19720e69 ">
              <p>Performs the one-time setup tasks in Salesforce for the publisher's ad sales business.</p>
              <ul>
                <li>Provides users role-based access to manage their tasks and
                  responsibilities</li>

                <li>Enables features that run the ad sales business</li>

                <li>Creates ad sales-specific picklist values, fields, and records</li>

                <li>Extends default context definitions and pricing procedures</li>

                <li>Enables preconfigured flows</li>

                <li>Configures process automation features such as Salesforce Document Generation,
                  Advanced Approvals, and Salesforce Contracts</li>

                <li>Customizes Media Ad Sales Management app and media plans</li>

                <li>Creates an Experience Cloud site for external users to view or create
                  advertisement campaigns</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d19720e66 ">System integrators</td>

            <td data-label="Responsibilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d19720e69 ">
              <p>Performs the one-time integration tasks to integrate the publisher's Salesforce
                instance with their external systems.</p>
              <ul>
                <li>Creates integrations to send advertisement campaign orders to external
                  systems</li>

                <li>Creates integration to get ad placement availability information from external
                  ad server</li>

              </ul>
              <p style="margin-bottom:0;">Advertising Sales Management provides prebuilt resources such as Dynamic
                Revenue Orchestrator, Salesforce Flow action, and Mulesoft Direct apps for
                external system integrations.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Roles in Managing Ad Sales Business

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19720e152">Role</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19720e155">Responsibilities</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d19720e152 ">Ad sales admin</td>

            <td data-label="Responsibilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d19720e155 ">
              <p>Performs tasks that enable media planners and sales reps to manage and run the
                publisher's ad sales business.</p>
              <ul>
                <li>Manages external ad server details, including internal user, and advertiser
                  and agency access</li>

                <li>Adds the publisher's complete ad product and service inventory in
                  Salesforce</li>

                <li>Designs product configuration rules for the publisher's products and
                  services</li>

                <li>Decides the pricing strategy of the publisher's ad placements</li>

                <li>Configures the targeting options that are available for media planners to use
                  in the ad placement targeting criteria for media plans</li>

              </ul>
              <p style="margin-bottom:0;">The role of an ad sales admin is usually assigned to one person in small or
                medium sized publishing companies but in large companies these responsibilities
                can be spread across multiple people such as ad inventory managers and ad revenue
                managers.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d19720e152 ">Media planner</td>

            <td data-label="Responsibilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d19720e155 ">
              <p>Manages tasks related to media plans that the publisher prepares during a sales
                cycle for advertisers and agencies.</p>
              <ul>
                <li>Creates proposals for request for proposals (RFPs) received.</li>

                <li>Designs media plans that are tailored to advertiser and agency
                  requirements.</li>

                <li>Creates reusable templates for media plans and ad placement targeting
                  criteria.</li>

                <li>Sends media plans for internal approvals and advertiser or agency
                  contracting</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d19720e152 ">Sales rep</td>

            <td data-label="Responsibilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d19720e155 ">
              <p>Manages tasks related to advertiser and agency engagement during sales cycles. </p>
              <ul>
                <li>Manages advertiser and agency relationships</li>

                <li>Generates pitch decks from proposals</li>

                <li>Works with advertisers and agencies to finalize media plans and convert them
                  to orders</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d19720e152 ">Ad operations specialist</td>

            <td data-label="Responsibilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d19720e155 ">
              <p>Manages tasks related preflight and in-flight order amendments.</p>
              <p style="margin-bottom:0;">The role of
                an ad operations specialist is usually assigned to media planners and sales reps
                in small or medium sized publishing companies.</p>
            </td>

          </tr>
        </tbody>
      </table>