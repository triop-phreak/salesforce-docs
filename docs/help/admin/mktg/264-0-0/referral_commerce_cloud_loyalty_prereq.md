---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc1d7b9d3bbc0e43353b13387eae3f63662854fb13031e6d1e13178ab172abaa
title: Referral Program Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_commerce_cloud_loyalty_prereq.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_commerce_cloud_loyalty_prereq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b561af648f06360f61a1b3e0bfe02b36ead4a21a0f012998303b5e4b22e66b6
description: Complete the prerequisites to prepare the reference org to run Referral Marketing-specific processes for orders placed by members on your B2C Commerce site.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Referral Program Prerequisites

Complete the prerequisites to prepare the reference org to run Referral Marketing-specific processes for orders placed by members on your B2C Commerce site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7942e72">Prerequisite</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7942e75">Reason</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7942e78">Details</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Prerequisite" class="slds-cell-wrap" style="vertical-align:top;" headers="d7942e72 ">Update the name of your referral program.</td>

          <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d7942e75 ">The reference org contains a sample referral program named NTO Insider. You can
            rename the referral program based on the requirements of your company.</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d7942e78 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Prerequisite" class="slds-cell-wrap" style="vertical-align:top;" headers="d7942e72 ">Promotions</td>

          <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d7942e75 ">Promotions for a customer acquisition can be shown on the product’s B2C Commerce
            page when members view the product.</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d7942e78 ">Add products for your referral program and associate the products with the
            promotions that you create.</td>

        </tr>
        <tr class="">
          <td data-label="Prerequisite" class="slds-cell-wrap" style="vertical-align:top;" headers="d7942e72 ">Create Fixed Value type voucher definitions and define a logic to issue
            vouchers.</td>

          <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d7942e75 ">
            <p>The Referral Marketing for Commerce reference implementation provides the
              capability for members to redeem Fixed Value type vouchers for orders. </p>
            <p style="margin-bottom:0;">The
              reference implementation doesn’t provide any inbuilt process to issue vouchers.
              Create a process to issue vouchers to members based on your referral program’s
              requirements.</p>
          </td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d7942e78 ">Create and activate voucher definitions. Then use rules in a referral program
            process to automate the process of issuing vouchers to members.</td>

        </tr>
        <tr class="">
          <td data-label="Prerequisite" class="slds-cell-wrap" style="vertical-align:top;" headers="d7942e72 ">
            <p>Enter the name of the referral program to be run on the B2C Commerce site in the
              Referral Marketing B2C Commerce. </p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Complete this prerequisite if you change the
                  name of the NTO Insider referral program.</div>
              </div>
            </div>
          </td>

          <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d7942e75 ">The Referral Marketing B2C Commerce: Orchestrate Member Qualifying points and
            Tier flow uses the name to identify transaction journals for which qualifying points
            are reset and referral program members whose tier and benefits are managed.</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d7942e78 ">Enter the name of the referral program in the Set Referral Program Name Variable
            element of the Referral Marketing B2C Commerce: Orchestrate Member Qualifying points
            and Tier flow.</td>

        </tr>
      </tbody>
    </table>