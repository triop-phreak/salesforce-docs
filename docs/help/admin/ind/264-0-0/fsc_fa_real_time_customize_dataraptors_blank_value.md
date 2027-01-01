---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b693019854bf0e3cc27f4c2b5aec567fb1a40cf96ed017a08a9b0e4d4a6eb9df
title: Customize Omnistudio Data Mappers to Show Blank Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_fa_real_time_customize_dataraptors_blank_value.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_fa_real_time_customize_dataraptors_blank_value.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fec8ce5059f77d75f1d811a99bafedd0d40be2636ac99fbf7d44ccbbbdc4255
description: When retrieving real-time financial account data from your core banking system to show on the FSCFinancialAccountSummary and FSCFinancialAccountDetails components, show a blank value for a field rather than the Salesforce value.
products:
  - Financial Services
release: "264"
---
# Customize Omnistudio Data Mappers to Show Blank Values

When retrieving real-time financial account data from your core banking system to show on the FSCFinancialAccountSummary and FSCFinancialAccountDetails components, show a blank value for a field rather than the Salesforce value.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35760e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35760e69 ">To use FSCFinancialAccountsSummary, OmniScript, Data Mappers, FlexCards, and
              Integration Procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35760e69 ">
              <p dir="ltr">Financial Services Cloud Extension OR Financial Services Cloud Foundations OR
                FSC Sales OR FSC Service</p>
              <p dir="ltr">AND</p>
              <p style="margin-bottom:0;" dir="ltr">OmniStudio User OR OmniStudio Admin permissions set</p>
            </td>

          </tr>
        </tbody>
      </table>

For example, if you want the field AvailableCredit to show real-time data from your core banking system, clone the FSCFetchFinanaiclAccountDetails Data Mapper and add a formula to show the Salesforce field value for AvailableCredit as blank.

FSCFetchFinancialAccountDetails — performs the extraction of field values for Financial Accounts. Fields can be added or removed from the Data Mapper to determine the fields that show on the FSCFinancialAccountsSummary and FSCFinancialAccountDetails components.

FSCTransformFinancialAccountsData — transforms the field values from the FSCFetchFinancialAccountDetails Data Mapper into an output so the fields can display on the FSCFinancialAccountsSummary and FSCFinancialAccountDetails cards.

1. From the App Launcher, find and select **OmniStudio**.
2. In the OmniStudio app, from the navigation bar, select **OmniStudio Data Mappers**.
3. Select **FSCTransformFinancialAccountsData** and click **Clone**.
4. Enter a name for the cloned Data Mapper and click **Save**.
5. In the new Data Mapper, select the **Formula** tab.
6. Find the Formula Result Path for Balance and copy the formula.
    
    ![Copy formula](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/financial_account_transactions/fsc_fa_real_time_dataraptor_balanceformula.png)
7. Scroll to the bottom, click **+Formula**, and paste the formula in the formula field.
    
    ![Update formula](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/financial_account_transactions/fsc_fa_real_time_dataraptor_formulafield.png)
8. Replace the field in the formula with your field: FSCFetchFinancialAccountDetails:FinancialAccounts:<fieldname>
9. Click the **Transforms** tab.
10. Remove the transform for the field: FSCFetchFinancialAccountDetails:FinancialAccounts: <fieldname>.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note This line only applies to fields that are already being fetched in the FSCFetchFinancialAccountDetails Data Mapper. If the field is new, or the line doesn’t exist, skip this step.
11. Click the plus icon and enter the details like this:
    
    - Input JSON Path: <field>
    - Output JSON Path: <field>
    - Output Data Type: **String**
        
        ![Update JSON](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/financial_account_transactions/fsc_fa_real_time_editjson.png)
12. Update the Data Mapper referenced in the FetchFinancialAccounts Integration Procedure.
    1. In the OmniStudio app, from the navigation bar, select **OmniStudio Integration Procedures**.
        
        ![Integration procedures](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/financial_account_transactions/fsc_fa_real_time_integration_procedures.png)
    2. Select FSC/FetchFinanicalAccounts.
    3. Click **Procedure Configuration**.
    4. Click **Create Version**.
    5. Replace the existing Data Mapper with the one you created.
    6. Activate the Integration Procedure.