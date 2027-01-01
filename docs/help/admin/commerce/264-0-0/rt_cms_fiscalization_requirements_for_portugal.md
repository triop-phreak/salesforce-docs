---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5006063f4f10aaf201781f4cd374d4ff4e52922255cfc469195490dbd800bf18
title: Fiscalization Requirements for Portugal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_fiscalization_requirements_for_portugal.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_requirements_for_portugal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2550be0170628b7903999750a2955443642c5b327f25e97fe3bafa7d1c308c7e
description: Report accurate VAT to Portugal’s tax authorities by following fiscalization requirements in Point of Sale.
products:
  - Commerce
release: "264"
---
# Fiscalization Requirements for Portugal

Report accurate VAT to Portugal’s tax authorities by following fiscalization requirements in Point of Sale.

Most European countries have unique fiscalization rules in place to confirm accurate reporting of Value Added Tax (VAT) to tax authorities. Fiscal requirements, at a high level, necessitate that every transaction be sequential, signed, and reported to tax authorities. The purpose of this article is to provide an overview of Portugal's fiscalization requirements.

- **[High-Level Requirments - Portugal](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_high_level_requirements_portugal.htm&release=264.0.0&type=5)**  
    Use the Point of Sale (POS) app to meet Portugal’s fiscalization requirements.
- **[Offline Behavior - Portugal](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_offline_behavior_portugal.htm&release=264.0.0&type=5)**  
    Due to Portuguese regulations, printing receipts in offline mode is unavailable. Transactions are fiscalized when the system is online. Store associates enter the paper receipt number from the preprinted receipt given to the customer into the Point of Sale (POS) app.
- **[Setup and Configure Merchants - Portugal](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_setup_and_configure_merchants_portugal.htm&release=264.0.0&type=5)**  
    Set up the ATCUD for each register and document type by sharing the required information with your Point of Sale Customer Success Manager
- **[Access to Reporting - Portugal](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_access_to_reporting_portugal.htm&release=264.0.0&type=5)**  
    Access SAFT-PT files to send them to Portuguese tax authorities monthly. You can download fiscalization reports for each register in a store via Point of Sale CMS.
- **[Other Country-Specific Information - Portugal](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_other_country_specific_information_portugal.htm&release=264.0.0&type=5)**  
    To comply with Portugal's VAT requirements, merchants accepting gift cards must include a line item with 0% VAT in their VAT file in Point of Sale.