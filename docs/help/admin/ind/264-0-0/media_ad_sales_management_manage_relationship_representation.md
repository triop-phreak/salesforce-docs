---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e4c3be717697162eb7c37e12f643ba04b1b58f40f7e048eb656ca5f4cded7a8
title: How Advertiser and Agency Information is Represented in Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_manage_relationship_representation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_relationship_representation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5fe52e3e43bd6329e5241ea71816c57daf2d3024bf516b04033f0008190b7e06
description: Familiarize yourself with how your company's clients such as advertisers and agencies are represented in Advertising Sales Management. Understand how to relate agencies and advertisers, manage points of contact for advertisers and agencies, and map ad servers to advertisers and agencies.
products:
  - Media
release: "264"
---
# How Advertiser and Agency Information is Represented in Advertising Sales Management

Familiarize yourself with how your company's clients such as advertisers and agencies are represented in Advertising Sales Management. Understand how to relate agencies and advertisers, manage points of contact for advertisers and agencies, and map ad servers to advertisers and agencies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d103793e65">Business Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d103793e68">Example</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d103793e71">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d103793e65 ">A publisher wants to add information about all the advertisers and agencies
              that it services.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d103793e68 ">Gotham Media serves advertisements on its media properties for advertisers and
              their hired media agencies.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d103793e71 ">Create Account records for each advertiser and agency that you company works
              with.</td>

          </tr>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d103793e65 ">A publisher wants to create a hierarchy between an advertiser and all its
              brand.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d103793e68 ">Gotham Media serves advertisements on its media properties for multiple brand
              of an advertiser.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d103793e71 ">Create Account records for each brand of the advertiser and associate the brand
              accounts with the parent account that represents the advertiser.</td>

          </tr>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d103793e65 ">The sales team of a publisher wants to relate agencies with the advertisers
              that the agencies work on behalf of.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d103793e68 ">Gotham Media engages with agencies that work on behalf of advertisers and the
              sales team at Gotham Media wants to map agencies to the advertisers they work on
              behalf of.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d103793e71 ">
              <ul>
                <li>Create a Party Role Relationship record to represent the relationship between
                  advertisers and agencies.</li>

                <li>Create Account Account Relationship records to associate agencies with the
                  advertisers they work on behalf of.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d103793e65 ">The sales team of a publisher wants to add information about the advertiser and
              agency points of contact that they engage with.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d103793e68 ">Gotham Media engages with media buyers of advertisers and agencies during sales
              and post-sales cycles.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d103793e71 ">Create a Contact record for each advertiser or agency contact that your company
              engages with and associate the contacts with their respective accounts.</td>

          </tr>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d103793e65 ">A publisher wants to map advertisers and agencies with the external ad server
              instances that serve their advertisements on the publisher's media
              properties.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d103793e68 ">Gotham Media uses multiple external ad serve instances to serve advertisements
              on its media properties and each ad server instance is dedicated to serve ads for a
              specific set of advertisers and agencies.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d103793e71 ">Create Ad Server Account records to map external ad server instances with the
              advertisers or agencies that the ad server serves ads for.</td>

          </tr>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d103793e65 ">A publisher wants to list the contacts of advertisers and agencies who have
              access to the publisher's external ad server instances.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d103793e68 ">Gotham Media has provided a few contacts of the advertisers and agencies access
              to view orders and analytics on its ad server instances.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d103793e71 ">Create Ad Server Account Contact records to map contacts with their respective
              ad server accounts.</td>

          </tr>
        </tbody>
      </table>