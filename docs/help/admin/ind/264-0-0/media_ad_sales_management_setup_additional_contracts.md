---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe628697493b04e16819a423c47a291a2df420ce55d5c56c02b6913837c7b828
title: Salesforce Contracts for Your Advertising Sales Business
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_additional_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_additional_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 166401c34d47efb07235860a46cd0e874ec9bdea44fd2facfcad3e5492457914
description: Admins can set up Salesforce Contracts to enable sales reps to manage the end-to-end lifecycle of transactional contracts for media plans between the your company and advertisers or agencies.
products:
  - Media
release: "264"
---
# Salesforce Contracts for Your Advertising Sales Business

Admins can set up Salesforce Contracts to enable sales reps to manage the end-to-end lifecycle of transactional contracts for media plans between the your company and advertisers or agencies.

## Learn about Salesforce Contracts

Use these resources to familiarize yourself with how to generate contracts for media plans using Salesforce Contracts:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10150e47">Resource</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10150e50">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d10150e47 "><a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_integrate_docusign_with_salesforce_contracts_2.htm&amp;language=en_US" target="_blank">Get Started With Salesforce
                Contracts</a></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10150e50 ">
              <p>Learn how you can:</p>
              <ul>
                <li>Enable Salesforce Contracts</li>

                <li>Assign users the required permissions to work with Salesforce Contracts</li>

                <li>Create document template library</li>

                <li>Send contacts for e-signature using an integration with DocuSign</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d10150e47 "><a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_system_administration_for_salesforce_contracts.htm&amp;language=en_US" target="_blank">System Administration and Set Up for ​Salesforce
                Contracts</a></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10150e50 ">
              <p>Learn how you can:</p>
              <ul>
                <li>Use Context Service to decide which information from media plans and its
                  related records such as quotes, ad quotes, ad quote line, and ad quote line
                  delivery frequency are added to contracts generated for media plans</li>

                <li>Enable the Salesforce Contracts Console App</li>

                <li>Configure e-signature with DocuSign</li>

                <li>Configure design document templates</li>

                <li>Configure a button on the media plans to create contracts</li>

                <li>Set up an approval process for contracts</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Common Information to Include in Contracts for Media Plans

To generate contracts for media plans, the context definition used to populate contracts with media plan-related information must contain object and field mappings for this information:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10150e135">Information</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10150e138">Source</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d10150e135 ">Duration and budget of media plans</td>

            <td data-label="Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d10150e138 ">
              <p>These fields from Ad Quote:</p>
              <ul>
                <li>Start Date</li>

                <li>End Date</li>

                <li>Budget</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d10150e135 ">Opportunity and account that the media plans are tied to</td>

            <td data-label="Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d10150e138 ">
              <p>These fields from Quote:</p>
              <ul>
                <li>Opportunity Name</li>

                <li>Account Name</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d10150e135 ">Ad placement details in media plans</td>

            <td data-label="Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d10150e138 ">
              <ul>
                <li>These fields from Quote Line Item:<ul>
                    <li>Product</li>

                    <li>Net Total Price</li>

                    <li>Net Unit Price</li>

                    <li>Discount (Amount)</li>

                    <li>Discount (Percentage)</li>

                  </ul>
                </li>

                <li>These fields from Ad Quote Line:<ul>
                    <li>Quantity</li>

                    <li>Revised Price</li>

                  </ul>
                </li>

                <li>Ad Space Specification from Ad Quote Line Ad Space Spec</li>

                <li>These fields from Ad Quote Line Delivery Frequency:<ul>
                    <li>Delivery Count</li>

                    <li>Delivery Period</li>

                    <li>Delivery Period Unit</li>

                  </ul>
                </li>

                <li>These fields from Ad Quote Line Delivery Schedule:<ul>
                    <li>Delivery Days</li>

                    <li>Is Scheduled In Publisher Time Zone</li>

                    <li>Start Time</li>

                    <li>End Time</li>

                  </ul>
                </li>

                <li>These fields from Ad Quote Line Hiatus:<ul>
                    <li>Days</li>

                    <li>Start Date</li>

                    <li>End Date</li>

                  </ul>
                </li>

                <li>These fields from Ad Quote Line Target Value:<ul>
                    <li>Ad Target Category</li>

                    <li>Target Category Segment</li>

                    <li>Target Category Segment Value</li>

                    <li>Target Values</li>

                  </ul>
                </li>

                <li>These fields from Ad Quote Line Target Expression:<ul>
                    <li>Expression</li>

                    <li>Target Category</li>

                    <li>Target Category Segment</li>

                  </ul>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>