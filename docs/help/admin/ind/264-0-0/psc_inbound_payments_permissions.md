---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 546acff3b198b7bc4e003ede5c8399fb6e7f3030f2d12affbdbd1041d10c6f3c
title: Assign Permission Set Licenses and Permission Sets for Inbound Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_inbound_payments_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d77a90b690aa3c05f6ee28e0614faeaf599092c7d88834a9fad8d9764d7d8329
description: Give admins, agency employees, and constituents the access that they need to configure payments, process fees, and pay fees.
products:
  - Public Sector
release: "264"
---
# Assign Permission Set Licenses and Permission Sets for Inbound Payments

Give admins, agency employees, and constituents the access that they need to configure payments, process fees, and pay fees.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90652e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90652e60 ">To assign permission set licenses and permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90652e60 ">Manage Users and Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

Assigning the permission set also assigns the associated permission set license and grants the access that each user needs. For the permission set licenses required for Public Sector features, see [View and Assign Permission Set Licenses in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_assign_permset_licenses.htm&release=264.0.0&type=5 "Understand permission set licenses in Public Sector and how to assign them to users.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note To invoke the Recompute API for refunds, agency employees need a cloned Payment Admin permission set. Grant that cloned permission set Create and Edit access to the Payment Line Invoice entity. The standard Payment Admin permission set doesn't grant these permissions. Assign the cloned permission set to the agency employees who process refunds.

1. Assign these permission set licenses and permission sets to users who configure payments and manage merchant accounts.
    - Permission set licenses: Billing Advanced, Billing, and Public Sector Payments Integration
    - Permission sets: Payment Admin, Billing Admin, and Inbound Payment for Public Sector Access
2. Assign these permission set licenses and permission sets to agency employees, such as compliance officers or caseworkers.
    
    These users confirm payment status, manage disputes, and process refunds.
    
    - Permission set licenses: Billing Advanced, Billing, and Public Sector Payments Integration
    - Permission sets: Payment Operations User, Billing Operations User, and Inbound Payment for Public Sector Access
3. Assign the Inbound Payment for Public Sector Access Experience Cloud Users permission set to the Experience Cloud users who pay fees.