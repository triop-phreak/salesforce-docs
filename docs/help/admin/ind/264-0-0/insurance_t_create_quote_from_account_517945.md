---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21d97f2f73416924f9592faed145815149c85b1420b4f7f3916a37f2d59ef4d8
title: Create Quote from Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_create_quote_from_account_517945.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_create_quote_from_account_517945.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3abf2dd87886f8c23a9ce6f3da7cb460dd021ca24218c7440543cc79fae7985
description: If you are a broker or an internal user who creates policies for others, then we have some great news for you! You can now quickly create an Auto, Marine or Property quote from the account page with just a few clicks. Read on to see how it works.
products:
  - Insurance
release: "264"
---
# Create Quote from Account

If you are a broker or an internal user who creates policies for others, then we have some great news for you! You can now quickly create an Auto, Marine or Property quote from the account page with just a few clicks. Read on to see how it works.

You can create a quote in two ways:

- OmniScript Flow
- Quote UI Object

## OmniScript Flow

The OmniScript can be accessed from the OmniScript Designer under:

- Type - **insWC/CreateQuote**
- Version - **create Oppty and Quote**

You can launch the OmniScript from certain application where it can be accessed by:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d278957e87">
              <p style="margin-bottom:0;">Application</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d278957e93">
              <p style="margin-bottom:0;">Accessed By</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Application" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e87 ">
              <p style="margin-bottom:0;">Interaction Console</p>
            </td>

            <td data-label="Accessed By" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e93 ">
              <p style="margin-bottom:0;">Internal Insurance Agent</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Application" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e87 ">
              <p style="margin-bottom:0;">Admin Lightning Experience</p>
            </td>

            <td data-label="Accessed By" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e93 ">
              <p>Internal Insurance Agent</p>
              <p style="margin-bottom:0;">Vlocity Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

## What's In It

Here's what goes on behind the scenes of the OmniScript:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d278957e160">
              <p style="margin-bottom:0;">Component</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d278957e166">
              <p style="margin-bottom:0;">What It Is</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d278957e172">
              <p style="margin-bottom:0;">What It Does</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d278957e178">
              <p style="margin-bottom:0;">What It Calls</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e160 ">
              <p style="margin-bottom:0;">readPersonAccount</p>
            </td>

            <td data-label="What It Is" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e166 ">
              <p style="margin-bottom:0;">Omnistudio Data Mapper Extract Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e172 ">
              <p style="margin-bottom:0;">Retrieves details from the person account.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e178 ">
              <p style="margin-bottom:0;">ReadPersonAccount</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e160 ">
              <p style="margin-bottom:0;">newOpportunity</p>
            </td>

            <td data-label="What It Is" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e166 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e172 ">
              <p style="margin-bottom:0;">Gathers details about the opportunity.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e178 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e160 ">
              <p style="margin-bottom:0;">setProductCode</p>
            </td>

            <td data-label="What It Is" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e166 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e172 ">
              <p style="margin-bottom:0;">Based on the details entered, this component sets the value of the product code.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e178 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e160 ">
              <p style="margin-bottom:0;">setDefaults</p>
            </td>

            <td data-label="What It Is" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e166 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e172 ">
              <p style="margin-bottom:0;">Sets values for the account ID and the product.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e178 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e160 ">
              <p style="margin-bottom:0;">createQuoteandOppty</p>
            </td>

            <td data-label="What It Is" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e166 ">
              <p style="margin-bottom:0;">Integration Procedure</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e172 ">
              <p style="margin-bottom:0;">Retrieves the rated products, creates the opportunity and quote.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e178 ">
              <p style="margin-bottom:0;">createQuoteandOppty</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e160 ">
              <p style="margin-bottom:0;">viewQuote</p>
            </td>

            <td data-label="What It Is" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e166 ">
              <p style="margin-bottom:0;">Navigate Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e172 ">
              <p style="margin-bottom:0;">Navigates to the newly created quote</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d278957e178 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
        </tbody>
      </table>

## Quote UI Object

To create a quote from the UI, go to Actions on the account of the person you want to create a quote for, then click Create Quote. Enter all the required information and click Done.The quote is created and you can proceed with adding products and policies.