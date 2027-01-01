---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba035a1e9c313e11c5468b3bf6d8c3194f9c52f909fd2c455833541ec6fabfcd
title: Make Dealers Available for Selection in Vehicle and Asset Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_lending_dealer_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_dealer_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26565000bc7db2152d785ed695e7afdb94cba4c28f9ad7246032f4becc5e0a09
description: When customers apply for vehicle loans or leases, or when agents apply on behalf of customers, they select a dealership that they prefer based on the dealership name, city, or postal code. Create dealers in your org to make them available for selection as preferred dealerships during the application intake process.
products:
  - Automotive
release: "264"
---
# Make Dealers Available for Selection in Vehicle and Asset Lending

When customers apply for vehicle loans or leases, or when agents apply on behalf of customers, they select a dealership that they prefer based on the dealership name, city, or postal code. Create dealers in your org to make them available for selection as preferred dealerships during the application intake process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d134521e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d134521e63 ">To create service territories, business profiles, accounts, and operating hours
              :</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d134521e63 ">Automotive Foundation User permission set</td>

          </tr>
        </tbody>
      </table>

1. Create operating hours.
    
    See [Set Up Operating Hours in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_configure_schedulerset_up_operating_hours_and_holidays_in_automotive_cloud.htm&type=5&language=en_US).
2. Create account records for each dealership.
3. Create a service territory record for each dealership account and relate it to operating hours.
    
    The Service Territory Name, Postal Code, and City fields are used as input for search in the intake form. See [Set Up Service Territories in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_configure_schedulerset_up_service_territories_in_automotive_cloud.htm&type=5&language=en_US).
4. Associate the service territory to the business profile record of the dealer account.
    
    Make sure that the Service Territory field is added the Business Profile page layout. See [Associate Business Profiles with Service Territories in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_scheduler_businessprofileterritory.htm&type=5&language=en_US).