---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d258c401df3b145c1b160fb9f91acb1c6ef72ca7f63ad8cbdc3e62c400119834
title: Customize Financial Account Cards Using OmniStudio FlexCard Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_fa_customize_financial_account_cards_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_fa_customize_financial_account_cards_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db6f6614dec6bfa2e3f0f6e901d05b37df608baea2324d35fe3c3f5c6d8caa0d
description: In OmniStudio, customize the FSCFinancialAccountsSummary, FSCFinancialAccountDetails and FSCFinancialAccountTransactionDetails components to show information that is most relevant to users. This optional step configures the components to show information with clickable actions that change based on the information they contain. Customize the components that make up the FlexCard component before adding it to record pages.
products:
  - Financial Services
release: "264"
---
# Customize Financial Account Cards Using OmniStudio FlexCard Components

In OmniStudio, customize the FSCFinancialAccountsSummary, FSCFinancialAccountDetails and FSCFinancialAccountTransactionDetails components to show information that is most relevant to users. This optional step configures the components to show information with clickable actions that change based on the information they contain. Customize the components that make up the FlexCard component before adding it to record pages.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d243810e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d243810e69 ">To use Get Financial Account Details and Get Financial Account Transactions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d243810e69 ">
              <p style="margin-bottom:0;" dir="ltr">Financial Services Cloud Extension OR Financial Services Cloud Foundations OR
                FSC Sales OR FSC Service</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d243810e69 ">To assign permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d243810e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The FlexCard Designer is a declarative tool that makes it easy to build Lightning web components without code. Build a FlexCard by dragging elements onto its canvas. Creating UI components with FlexCards is all about sourcing the data and displaying and organizing the returned information in a meaningful way.

![FSC OmniStudio FlexCard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/financial_account_transactions/fsc_fa_flexcards.png)

1. From the App Launcher, fine and select **OmniStudio**.
2. In the OmniStudio app, from the navigation bar, select **OmniStudio FlexCards**.
3. To customize a component, click it and edit the properties.
    
    ![FSC FlexCard Omnistudio Edit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/financial_account_transactions/fsc_fa_edit_flexcards.png)
4. Save your changes.