---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01e42879304287fe41c71fd9a564cc20edbeab9c535fd46cdd209c80002550ad
title: Compare Segment Verification Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_eligibility_verification_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_eligibility_verification_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c47203a38fa39320620fc96e9a50abfa4e1c002f8d9dd17d89a84bed40ef56b
description: Compare the three available methods for verifying a member's Data Cloud segments to determine which best fits your business requirements.
products:
  - Loyalty Management
release: "264"
---
# Compare Segment Verification Methods

Compare the three available methods for verifying a member's Data Cloud segments to determine which best fits your business requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:22.22222222222222%">
        <col style="width:22.22222222222222%">
        <col style="width:22.22222222222222%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36454e74">Aspect</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36454e77">Query API for Multiple Data Spaces (Recommended)</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36454e80">Query API</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36454e83">Data Graph</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e74 "><strong>Approach</strong></td>

          <td data-label="Query API for Multiple Data Spaces (Recommended)" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e77 ">Newer</td>

          <td data-label="Query API" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e80 ">Legacy</td>

          <td data-label="Data Graph" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e83 ">Newer</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e74 "><strong>Activation and Publishing</strong></td>

          <td data-label="Query API for Multiple Data Spaces (Recommended)" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e77 ">Doesn't require activation. Segments need to be published.</td>

          <td data-label="Query API" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e80 ">Requires activation and segment publishing.</td>

          <td data-label="Data Graph" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e83 ">Doesn't require activation. Segments need to be published; data graphs need to be
            set up.</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e74 "><strong>Member Segment</strong></td>

          <td data-label="Query API for Multiple Data Spaces (Recommended)" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e77 ">
            <p>Loyalty Program Member</p>
            <p>Individual</p>
            <p style="margin-bottom:0;">Unified Individual</p>
          </td>

          <td data-label="Query API" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e80 ">Loyalty Program Member</td>

          <td data-label="Data Graph" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e83 ">
            <p>Loyalty Program Member</p>
            <p style="margin-bottom:0;">Individual</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e74 "><strong>Data Cloud One Support (Support in Companion org)</strong></td>

          <td data-label="Query API for Multiple Data Spaces (Recommended)" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e77 ">Yes</td>

          <td data-label="Query API" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e80 ">No</td>

          <td data-label="Data Graph" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e83 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e74 "><strong>Multi Data Space Support</strong></td>

          <td data-label="Query API for Multiple Data Spaces (Recommended)" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e77 ">Yes</td>

          <td data-label="Query API" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e80 ">No, only default</td>

          <td data-label="Data Graph" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e83 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e74 "><strong>Batch Support</strong></td>

          <td data-label="Query API for Multiple Data Spaces (Recommended)" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e77 ">Yes</td>

          <td data-label="Query API" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e80 ">Yes</td>

          <td data-label="Data Graph" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e83 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e74 "><strong>Product Support</strong></td>

          <td data-label="Query API for Multiple Data Spaces (Recommended)" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e77 ">
            <p>Loyalty Management</p>
            <p>Global Promotion Management</p>
            <p style="margin-bottom:0;">Referral
              Marketing</p>
          </td>

          <td data-label="Query API" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e80 ">Loyalty Management</td>

          <td data-label="Data Graph" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e83 ">
            <p>Loyalty Management</p>
            <p>Global Promotion Management</p>
            <p style="margin-bottom:0;">Referral
              Marketing</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e74 "><strong>Extra Setup Required</strong></td>

          <td data-label="Query API for Multiple Data Spaces (Recommended)" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e77 ">No</td>

          <td data-label="Query API" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e80 ">No</td>

          <td data-label="Data Graph" class="slds-cell-wrap" style="vertical-align:top;" headers="d36454e83 ">Install Data Graph data kit and deploy the data graph, or create
            manually.</td>

        </tr>
      </tbody>
    </table>