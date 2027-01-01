---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f8c3b87b3b6824107271594c7990cfc7eaae79d7f9a34f9f2c6b0f00ed27338
title: Provider Management Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_enable_provider_management_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_enable_provider_management_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d525b3866f2324860ebc33b1eab15d74a4d93419d0c79a7b42635a7a4f150079
description: Before you set up provider management in Public Sector, complete the prerequisites.
products:
  - Public Sector
release: "264"
---
# Provider Management Prerequisites

Before you set up provider management in Public Sector, complete the prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Enable Provider Management

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58646e84">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58646e84 ">To enable provider management settings:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58646e84 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Provider Management, and then select **Provider Management Settings**.
2. Turn on Provider Management: Let users manage a network of providers, their facilities, and their specialties.
3. Turn on View Healthcare Details: Let users see healthcare-specific details for providers.
4. For your provider Experience Cloud site:
    1. In the Quick Find box, enter Benefit Management, and then select **Program and Benefit Management Settings**.
    2. Turn on Program and Benefit Management: Allow users to access all benefit assignment and goal assignment records when the user has access to the benefit assignment and goal assignment's parent records.
    3. In the Quick Find box, enter Provider Management, and then select **Provider Management Settings**.
    4. Turn on Benefit Assignment Access: Restrict providers from accessing child benefit assignment records on an Experience Cloud site based on the parent record access.

## Enable Program and Benefit Management

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58646e200">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58646e200 ">To enable program and benefit management settings:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58646e200 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Benefit, and then select **Program and Benefit Management Settings**.
2. Turn on Create and manage your programs, benefits, and goals.
3. Select **Benefit Disbursement Settings**, and then turn on Create and manage benefit disbursements.

## Enable Case Referrals

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58646e273">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58646e273 ">To enable case referrals:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58646e273 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Program and Case Management, and then select **Case Referrals Settings**.
2. Turn on Create and manage referrals.

## Assign Permissions

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58646e337">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58646e337 ">To assign permission sets:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58646e337 ">
                <p>Assign Permission Sets </p>
                <p>AND</p>
                <p style="margin-bottom:0;">View Setup and Configuration</p>
              </td>

            </tr>
          </tbody>
        </table>

Assign these permission sets to anyone who sets up provider management or handles provider information, such as Salesforce admin, caseworkers, internal org users.

- Advanced Program Management
- Benefit Disbursement Access
- Care Plans Access
- Case Referral
- OmniStudio User
- Program and Benefit Management Access
- Provider Management Access
- Public Sector Access