---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12e32c2d8c4b67d168fd4f67e1896fb3045b61af557d652a26a7da76662e411e
title: Assign Permissions to Integration Users for Offer Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/offers_integration_user_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.offers_integration_user_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4118191fcde54bfeb922556859ffff3a237197c74df6f3ef24ee1deafb04ca03
description: Offer Management provides Connect APIs for integration with external systems. Assign the required permission sets to integration users so they can execute these APIs.
products:
  - Marketing
release: "264"
---
# Assign Permissions to Integration Users for Offer Management

Offer Management provides Connect APIs for integration with external systems. Assign the required permission sets to integration users so they can execute these APIs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d23594e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23594e69 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23594e69 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Required Permission Sets for Integration Users   
| Name | Usage | Business Requirement |
| --- | --- | --- |
| Offer Designer | Provides access to create, edit, and manage Offer records and Offer Treatments. | Execute the Eligible Offers API to find the list of promotions that are eligible for a customer's cart. |
| Data Cloud User | Provides access to segments used for offer targeting. | Create segments from demographic and behavioral data to target high-intent customer groups. |