---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a3c4372d952ab67aba50606a3407df3bfc5c171e037afba0118d95c0c4c4d85
title: How Advertisement Campaign Information is Represented in Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_manage_opportunity_representation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_opportunity_representation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44368d3ba14ef24fe1d6c1f8517ebc0bd459d44e8dd2618a66d54904616197a8
description: Familiarize yourself with how sales reps and media planners can extract information for request for proposals (RFPs) and create advertisement campaigns in Salesforce. Advertisement campaigns are represented as opportunities and ad opportunities in Salesforce.
products:
  - Media
release: "264"
---
# How Advertisement Campaign Information is Represented in Advertising Sales Management

Familiarize yourself with how sales reps and media planners can extract information for request for proposals (RFPs) and create advertisement campaigns in Salesforce. Advertisement campaigns are represented as opportunities and ad opportunities in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Growth or Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60613e65">Business Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60613e68">Example</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60613e71">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d60613e65 ">Sales reps want to create advertisement campaigns based on the
              information received from RFPs.</td>

            <td data-label="Example" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d60613e68 ">The sales reps at Gotham Media create an advertisement campaign as
              soon as they receive an RFP from advertisers or agencies.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d60613e71 ">
              <p>Create Opportunity records to enter primary campaign details such as:</p>
              <ul>
                <li>Advertiser or agency for which the campaign is created</li>

                <li>Close date and stage of the campaign</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d60613e71 ">
              <p>Create Ad Opportunity records to enter advertisement campaign specific details
                such as:</p>
              <ul>
                <li>Deal and media type of the campaign</li>

                <li>Strategy and duration of the campaign</li>

                <li>Unique identifier of the campaign on external systems such as ad servers</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>