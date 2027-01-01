---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0caf16655f84de5e71acbd5c05313391197c9b0c8a8e7b4e7738066e08b48cfe
title: Create an Integration Definition for Financial Account Transaction Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_fa_create_integration_definition_fa_transaction_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_fa_create_integration_definition_fa_transaction_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fc30c4fe94745e4bd22492eca11b33abf5973c2947c87575e07de8ec24a5468
description: Create integration definitions for APIs for Get Financial Account Transaction Details.
products:
  - Financial Services
release: "264"
---
# Create an Integration Definition for Financial Account Transaction Details

Create integration definitions for APIs for Get Financial Account Transaction Details.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78016e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78016e72 ">To use Get Financial Account Details and Get Financial Account Transactions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78016e72 ">
              <p style="margin-bottom:0;" dir="ltr">Financial Services Cloud Extension OR Financial Services Cloud Foundations OR
                FSC Sales OR FSC Service</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78016e72 ">To assign permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78016e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
2. Click **New**.
3. To create the configuration for Get Financial Account Transaction Details, enter the details as shown here:
    
     
    | Field Name | Field Value |
    | --- | --- |
    | Type | Apex Defined |
    | Name | FSC GetTransaction |
    | Developer Name | FSC\_GetTransaction |
    | Description | Config for get transaction api |
    
    ![FSC Create an integration definition get transaction](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/financial_account_transactions/fsc_fa_create_integration_definition.png)
4. Click **Next**.
5. In the Apex Class field, select **financialservices.TransactionServiceIntegrationProvider**.
6. The Attribute Name and Attribute Value are autopopulated. To point to a different named credential, enter an Attribute Name and Attribute Value.
7. Click **Save**.