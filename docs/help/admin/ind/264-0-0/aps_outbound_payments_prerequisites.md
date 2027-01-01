---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1776b3fe2e054a1a4992eb55dd2336b7605b5f75289aeb1226c2e18799f324ae
title: Outbound Payments Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_outbound_payments_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_outbound_payments_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aff4fe2ba7b8bd23f957f53520f46a5a736a60eed4258f5fcaf8a000f9f3e5f6
description: Enable settings, turn on related features, and assign permissions before you configure outbound payments.
products:
  - Public Sector
release: "264"
---
# Outbound Payments Prerequisites

Enable settings, turn on related features, and assign permissions before you configure outbound payments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Enable Outbound Payment Settings

From Setup, in the Quick Find box, enter Outbound Payments, and then select **Outbound Payment Settings**.

Turn on **Provide access to Outbound Payments in Public Sector Solutions**.

## Enable Program and Benefit Management

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88143e109">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88143e109 ">To enable program and benefit management settings:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88143e109 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Benefit, and then select **Program and Benefit Management Settings**.
2. Turn on Create and manage your programs, benefits, and goals.
3. Select **Benefit Disbursement Settings**, and then turn on Create and manage benefit disbursements.

## Assign Permissions

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88143e182">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88143e182 ">To assign permission sets:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88143e182 ">
                <p>Assign Permission Sets </p>
                <p>AND</p>
                <p style="margin-bottom:0;">View Setup and Configuration</p>
              </td>

            </tr>
          </tbody>
        </table>

Assign these permission sets to users who work with outbound payments.

- For internal users, assign the Outbound Payment Access for Public Sector permission set and the Benefit Disbursement permission set. These permission sets grant read access to outbound payment objects.
- For community users, assign the Outbound Payment Access for Public Sector Solutions in Experience Cloud permission set.

Then enable [field-level security](https://help.salesforce.com/s/articleView?language=en_US&id=platform.modifying_field_access_settings.htm) for these fields.

 
| Field | Objects |
| --- | --- |
| Payment Instruction Status | Claim, Payment Request, Benefit Disbursement |
| Payment Instrument ID | Payment Instruction, Benefit Assignment, Claim |