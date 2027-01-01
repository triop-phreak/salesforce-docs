---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af00869f75805c0e314a6a8703f758a77807dc20acc71630b523e2df29c0c461
title: Before You Turn On Salesforce Maps Lite
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_core_salesforce_maps_lite_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_core_salesforce_maps_lite_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00539c6ee54b02ca773c98461bcf0f0853c1eee110ea03457e3be0b6ae558169
description: Anticipate the behaviors and outcomes that your sales reps experience when you turn on Salesforce Maps Lite.
products:
  - Sales Cloud
release: "264"
---
# Before You Turn On Salesforce Maps Lite

Anticipate the behaviors and outcomes that your sales reps experience when you turn on Salesforce Maps Lite.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Eligible <strong>Performance</strong> and <strong>Unlimited</strong> Editions with Sales, Service, Industry Clouds, and Government Cloud Plus. Not available for customers complying with Hyperforce European Union Operating Zone data residency requirements. For eligibility requirements, contact your account executive.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:21.45922746781116%">
        <col style="width:78.54077253218884%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69788e64">Your Reps’ Goal</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69788e67">What to Expect from Salesforce Maps Lite</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Your Reps’ Goal" class="slds-cell-wrap" style="vertical-align:top;" headers="d69788e64 ">Plot records on the map</td>

          <td data-label="What to Expect from Salesforce Maps Lite" class="slds-cell-wrap" style="vertical-align:top;" headers="d69788e67 ">
            <p>It determines record locations using coordinates in latitude and longitude fields.
              Those fields differ depending on the kinds of records that your reps plot. Specifically:</p>
            <ul>
              <li>Accounts require Billing Latitude and Billing Longitude fields.</li>
              <li>Contacts require Mailing Latitude and Mailing Longitude fields.</li>
              <li>Leads require Latitude and Longitude fields.</li>
            </ul>
            <p>That way, the map can:</p>
            <ul>
              <li>Show up to 50 records at a time, providing they include accurate addresses.</li>
              <li>Include pagination that lets reps access other records in batches of 50 or fewer.</li>
            </ul>
            <p style="margin-bottom:0;">But for your reps to plot records without latitude and longitude coordinates, Salesforce
              Maps Lite generates coordinates for them. Generated coordinates last for just that session in
              Salesforce Maps Lite.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Your Reps’ Goal" class="slds-cell-wrap" style="vertical-align:top;" headers="d69788e64 ">Work with records in bulk</td>

          <td data-label="What to Expect from Salesforce Maps Lite" class="slds-cell-wrap" style="vertical-align:top;" headers="d69788e67 ">
            <p>It includes a list of the records that correspond with the record markers that appear
              on the map. The list:</p>
            <ul>
              <li>Shows up to 50 records simultaneously.</li>
              <li>Provides up to 15 fields for each record based on the fields that appear in the object’s
                list views.</li>
              <li>Lets reps locate a specific record marker on the map when they select its corresponding
                record from the list.</li>
              <li>Indicates which records don’t appear on the map because they require address
                corrections.</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Your Reps’ Goal" class="slds-cell-wrap" style="vertical-align:top;" headers="d69788e64 ">Perform actions on individual records</td>

          <td data-label="What to Expect from Salesforce Maps Lite" class="slds-cell-wrap" style="vertical-align:top;" headers="d69788e67 ">
            <p>It includes functions directly in record markers on the map. When your reps select
              record markers:</p>
            <ul>
              <li>The same fields appear as the ones in the list of records.</li>
              <li>Clustered with other nearby markers relative to their zoomed view, reps can navigate
                them using pagination functions or show the cluster of records in a list.</li>
            </ul>
          </td>

        </tr>
      </tbody>
    </table>