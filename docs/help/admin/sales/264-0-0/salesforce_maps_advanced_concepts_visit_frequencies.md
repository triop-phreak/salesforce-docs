---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1e8187e6f36884d4c0a979951e2788bb76a8af893568f509d5a1ae81156f03e
title: Complex Visit Frequencies and Windows for Consumer Goods Reps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_advanced_concepts_visit_frequencies.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_advanced_concepts_visit_frequencies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8120226754c5d76e18d4294e2fd63438488085b2703833c666c651c01bbdf0eb
description: Suppose you’re a retail sales manager using Consumer Goods to support brick-and-mortar store accounts and seasonal retail pop-up stores. It can be a challenge to balance routes to maintain customer satisfaction and meet visit targets. And you want to avoid burning out your reps. Use this checklist to assemble your data and criteria before you generate routes in Salesforce Maps Advanced.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Complex Visit Frequencies and Windows for Consumer Goods Reps

Suppose you’re a retail sales manager using Consumer Goods to support brick-and-mortar store accounts and seasonal retail pop-up stores. It can be a challenge to balance routes to maintain customer satisfaction and meet visit targets. And you want to avoid burning out your reps. Use this checklist to assemble your data and criteria before you generate routes in Salesforce Maps Advanced.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/images/icon_note.png)

Note Salesforce Maps Advanced schedules reps for in-person visits only.

**Pre-Implementation Checklist**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20.32520325203252%">
          <col style="width:79.67479674796748%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2775e69">Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2775e72">Scenario Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d2775e69 ">Calendar object</td>

            <td data-label="Scenario Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d2775e72 ">The object that represents rep visits. In this scenario, rep visits are
              represented by visit records in Consumer Goods, so you add a lookup relationship to
              the visit object in Routes &amp; Schedule in Setup.</td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d2775e69 ">Routable object for location data</td>

            <td data-label="Scenario Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d2775e72 ">
              <p>The object containing the locations of your retail accounts. In this scenario, you use
                the Retail Store object, with location information in that object.</p>
              <p style="margin-bottom:0;">With location data you
                can generate the most efficient routes for your reps.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d2775e69 ">Visit frequency and visit windows</td>

            <td data-label="Scenario Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d2775e72 ">In this scenario, the Retail Stores object contains formula fields for minimum and
              maximum days between visits derived from quarterly visit requirements. The Retail Stores
              object looks up to visit windows that contain standard business hours and temporary visit
              windows for seasonal businesses.</td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d2775e69 ">Visit object</td>

            <td data-label="Scenario Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d2775e72 ">The object containing data about whether your reps have completed a visit. In
              this scenario, your visit object is the Visit object in Consumer Goods.</td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d2775e69 ">Assigned accounts</td>

            <td data-label="Scenario Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d2775e72 ">Accounts are assigned to reps through a user lookup field on the routable object. In
              this scenario, the account owner is responsible for visiting stores. When you generate
              routes, the optimization process adds stops to your reps’ schedules for the accounts that
              they own.</td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d2775e69 ">Visit timeframe</td>

            <td data-label="Scenario Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d2775e72 ">You’re generating routes for the fourth quarter of the calendar year, so your start
              date is October 1 and the end date is December 31.</td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d2775e69 ">Maximum shift length and other settings</td>

            <td data-label="Scenario Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d2775e72 ">Your field reps have a maximum shift of 7 hours.</td>

          </tr>
        </tbody>
      </table>

## Example for Determining Days Between Visits

Your customers expect three visits every quarter.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.452006980802793%">
          <col style="width:82.54799301919721%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2775e169">Determine </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2775e172">By Using this Method</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Determine" class="slds-cell-wrap" style="vertical-align:top;" headers="d2775e169 ">Maximum days</td>

            <td data-label="By Using this Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d2775e172 ">
              <p>Calculate the number of days in the quarter.</p>
              <p style="margin-bottom:0;">90 days / 3 months = 30 days maximum
                between visits</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Determine" class="slds-cell-wrap" style="vertical-align:top;" headers="d2775e169 ">Minimum days</td>

            <td data-label="By Using this Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d2775e172 ">Decide on a number of days between visits that’s less than 30 so that optimizations
              can adjust visit schedules and increase the likelihood of achieving full coverage.</td>

          </tr>
        </tbody>
      </table>

## Customers Who Require Special Visit Schedules

When visit requirements for customers vary, you can route reps through the same neighborhoods multiple times. To help your reps avoid repeat trips through the same neighborhoods on different days, cluster visits geographically. To do so, determine a common denominator for the minimum days between visits such as 7, 14, 21, or 28.

#### See Also

- [_Salesforce Help_: Retail Execution for Sales Managers](https://help.salesforce.com/s/articleView?id=ind.retail_concept_user_field_reps.htm&type=5&language=en_US)