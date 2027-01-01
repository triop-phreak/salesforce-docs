---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c5215657cc0f6a602d44c9696e5b600e661fa896027e4ca125dc0961267dcfd
title: Create an Integration Definition for Financial Account Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_fa_create_integration_definition_fa_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_fa_create_integration_definition_fa_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14a35e44000149d323890a778e898cd00adc8ac4a5d0693ba230a669cc72b45b
description: Create integration definitions for APIs for Get Financial Account Details.
products:
  - Financial Services
release: "264"
---
# Create an Integration Definition for Financial Account Details

Create integration definitions for APIs for Get Financial Account Details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d272418e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d272418e69 ">To use Get Financial Account Details and Get Financial Account Transactions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d272418e69 ">
              <p style="margin-bottom:0;" dir="ltr">Financial Services Cloud Extension OR Financial Services Cloud Foundations OR
                FSC Sales OR FSC Service</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d272418e69 ">To assign permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d272418e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
2. Click **New**.
3. To create the configuration for Get Financial Account Details, enter the details as shown here:
    
     
    | Field Name | Field Value |
    | --- | --- |
    | Type | Apex Defined |
    | Name | FSC GetBalance |
    | Developer Name | FSC\_GetBalance |
    | Description | Config for get balance api |
    
    ![FSC integration definition get balance](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/financial_account_transactions/fsc_fa_create_integration_definition_getbalance.png)
4. Click **Next**.
5. In the Apex Class field, select **financialservices.AccountBalanceServiceIntegrationProvider**.
6. The Attribute Name and Attribute Value are autopopulated. To point to a different named credential, enter an Attribute Name and Attribute Value.
7. Click **Save**.