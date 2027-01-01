---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a6c84cb21f3ef30a1d4e165e82d7becba9beb26ce6ea50e94cffbc7e5f15a23
title: View Real-Time Account and Financial Account Information
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_fa_view_real_time_financial_account_information.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_fa_view_real_time_financial_account_information.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f854b09c3e3c0c240b986e93050774942bbe66bea504fc9a2a6d8f483c311bc
description: Using the Data Consumption Framework, MuleSoft integration, and FlexCards components, show your users real-time account and financial account details and transaction details. The refresh button on the FSCFinancialAccountsSummary, FSCFinancialAccountDetails, and FSCFinancialAccountTransactionDetails components lets your users quickly see up-to-date client financial information.
products:
  - Financial Services
release: "264"
---
# View Real-Time Account and Financial Account Information

Using the Data Consumption Framework, MuleSoft integration, and FlexCards components, show your users real-time account and financial account details and transaction details.  The refresh button on the FSCFinancialAccountsSummary, FSCFinancialAccountDetails, and FSCFinancialAccountTransactionDetails components lets your users quickly see up-to-date client financial information.

- **[Enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&release=264.0.0&type=5)**  
    Turn on the setting to retrieve real-time financial account and transaction information from your external core banking system. When this setting is off, account information is retrieved from Salesforce.
- **[Enable Mulesoft for Integration for Real-Time Account and Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_mulesoft_integration.htm&release=264.0.0&type=5)**  
    Turn on Mulesoft integration.
- **[Create an Integration Definition for Financial Account Details](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_create_integration_definition_fa_details.htm&release=264.0.0&type=5)**  
    Create integration definitions for APIs for Get Financial Account Details.
- **[Create an Integration Definition for Financial Account Transaction Details](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_create_integration_definition_fa_transaction_details.htm&release=264.0.0&type=5)**  
    Create integration definitions for APIs for Get Financial Account Transaction Details.
- **[Customize Financial Account Cards Using OmniStudio FlexCard Components](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_customize_financial_account_cards_omnistudio.htm&release=264.0.0&type=5)**  
    In OmniStudio, customize the FSCFinancialAccountsSummary, FSCFinancialAccountDetails and FSCFinancialAccountTransactionDetails components to show information that is most relevant to users. This optional step configures the components to show information with clickable actions that change based on the information they contain. Customize the components that make up the FlexCard component before adding it to record pages.
- **[Customize the Financial Account Page Layout](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_customize_fa_page_layout.htm&release=264.0.0&type=5)**  
    Add the Source System ID field to the Financial Account page layout. This field shows the ID of the financial account in the core banking system. The ID determines which account to pull data from in the core banking system.
- **[Customize Omnistudio Data Mappers to Show Blank Values](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_real_time_customize_dataraptors_blank_value.htm&release=264.0.0&type=5)**  
    When retrieving real-time financial account data from your core banking system to show on the FSCFinancialAccountSummary and FSCFinancialAccountDetails components, show a blank value for a field rather than the Salesforce value.