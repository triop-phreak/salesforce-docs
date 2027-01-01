---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cb44842cb4c249722e109cccc08ffe5f3fcf3abc4db46cf2293874905d6ad40
title: Activate the Benefit Recertification Flow Omniscripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_activate_recertification_omniscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_activate_recertification_omniscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11eebf2412f249c7cc67a53d23b813c0576e516269af382c056c1e57a1958214
description: Activate the Omniscripts that constituents use to recertify for a benefit.
products:
  - Public Sector
release: "264"
---
# Activate the Benefit Recertification Flow Omniscripts

Activate the Omniscripts that constituents use to recertify for a benefit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98012e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98012e63 ">To activate Omniscripts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98012e63 ">OmniStudio Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Omniscripts**.
2. Expand **Recertification/HouseholdIncome**, and then select **Recertify Household Income (Version 1)**.
    
    If you customized the Integration Procedure, make sure that you activate the correct version.
3. Click **Activate Version**.
4. Repeat the steps to activate these Omniscripts. If you customized them, make sure that you activate the correct version.
    
    - Recertification/Application - ApplyForRecertification (Version 1)
    
    These Omniscripts are used in both the benefit recertification and the change of circumstances flows. If you set up the change of circumstances flow and activated the correct versions of these Omniscripts, you don’t need to activate them again.
    
    - ChangeOfCircumstances/UpdateHouseHoldMemberDetails - Update HouseHold Member Details (Version 1)
    - ChangeOfCircumstances/SignatureCapture - SignatureCapture (Version 1)
    - ChangeOfCircumstances/ApplicationSubmissionConfirmation - ApplicationSubmissionConfirmation (Version 1)