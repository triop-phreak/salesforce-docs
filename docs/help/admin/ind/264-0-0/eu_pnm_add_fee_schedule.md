---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b6398e461bfafbff5c0c4c2fddab4ea14b754c7fc904b87adb25b1d20a8c118
title: Add Fee Schedule Information for Fee-for-Service Contract Payment Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/eu_pnm_add_fee_schedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.eu_pnm_add_fee_schedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f51a42046021c9350c1cc7173a28043629ec55fd0855789a67e332769af0703c
description: As an actuary, you can create a library of fee schedule information based on the comprehensive list published by CMS (Centers for Medicare and Medicaid Services). Your contracting specialist can then use this fee schedule information as a base to define the payment terms for contracts of Fee-for-Service payment type.
products:
  - Health
release: "264"
---
# Add Fee Schedule Information for Fee-for-Service Contract Payment Types

As an actuary, you can create a library of fee schedule information based on the comprehensive list published by CMS (Centers for Medicare and Medicaid Services). Your contracting specialist can then use this fee schedule information as a base to define the payment terms for contracts of Fee-for-Service payment type.

### Required Editions

A fee schedule library provides information on the standard fees for different time periods. To create a well-defined library, you need:

- Fee schedule definition records that indicate the effective time period.
- Care fee schedule item records that specify the fees for each procedure code. These records are always created within the context of a fee schedule definition and multiple records can be associated with a fee schedule definition.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20298e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20298e78 ">To add fee schedule information</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20298e78 ">Create, Read, Update, and Delete access on Fee Schedule Definition and Care Fee
              Schedule Items objects</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Fee Schedule Definitions**.
2. Click **New** and enter the name, effective start and end date, and description of the fee schedule definition. Then save your changes.
3. Click the **Related** tab, then click **New** in the Care Fee Schedule Items related list.
4. Provide the facility and non-facility price for a selected procedure and save your changes. Specify the price based on the data published by CMS.
5. Add more care fee schedule item records for all the required procedure codes and save your changes.

We now have the fee schedule information all set for the selected time period. Your contracting specialist can now select this fee schedule definition when creating a contract payment agreement of Standard Care Fee Agreement type. And, the payment terms defined in the selected fee schedule definition are applied for the contract.