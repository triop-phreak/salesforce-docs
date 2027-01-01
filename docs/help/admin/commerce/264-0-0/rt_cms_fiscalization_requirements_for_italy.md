---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbdffd429a70e29759a8441e3761fc005667a8b8a2e9346b559e5a5ffd69b8b1
title: Fiscalization Requirements for Italy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_fiscalization_requirements_for_italy.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_requirements_for_italy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67d9285f4d085654734d7a5f5e96299fcc3312abdf48667a04ece8368d4e5e31
description: Set up Epson FP90III RT model printer and configure Point of Sale CMS to gain fiscalization compliance in Italy.
products:
  - Commerce
release: "264"
---
# Fiscalization Requirements for Italy

Set up Epson FP90III RT model printer and configure Point of Sale CMS to gain fiscalization compliance in Italy.

## Prerequisites

- Modern POS App Build: 7.7.2 or later, 9.5.1 for multitender order refunds.
- Platform Support: iPhone & iPad.
- Offline Support: Yes (partially).

## Offline Behavior

FP90 III printers can function in situations where there's no internet connection but an intranet connection is available. In other words, the POS app can connect to the printer in offline mode. However, if there's a complete internet outage, the printer won't operate.

While operating in offline mode and connected to the printer, the POS app can perform these functions:

- Print regular sale receipts
- Print return/exchange receipts
- Print X and Z reports
- Reprints of receipts while in offline mode, aren’t possible. For a quick reference of the online and offline capabilities, refer to this article. [Fiscalization Online and Offline Capabilities](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_online_and_offline_capabilities.htm&release=264.0.0&type=5 "Quickly learn which fiscalization methods countries support in online and offline mode. Use this when configuring fiscalization in Point of Sale.")

- **[Hardware Configuration and Setup - Italy](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_hardware_configuration_and_setup_italy.htm&release=264.0.0&type=5)**  
    Set up your Epson fiscal printer to connect to your POS. Then, obtain the IP address so you can manually add the printer to the POS app and begin fiscalization.
- **[CMS Configuration and Setup - Italy](https://help.salesforce.com/s/articleView?id=commerce.rt_cms__fiscalization_configuration_and_setup_italy.htm&release=264.0.0&type=5)**  
    Configure fiscalization requirements for Italy in Point of Sale (POS) CMS and change the logo, department number, and X and Z report settings.
- **[POS App Flow](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_pos_app_flow_italy.htm&release=264.0.0&type=5)**  
    The POS app lets store workers do important sales tasks, like printing tax-adjusted receipts after a sale and storing data in the cloud for tax reporting.
- **[Troubleshooting - Italy](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_troubleshooting_printing_receipts_italy.htm&release=264.0.0&type=5)**  
    Troubleshoot issues when printing fiscal receipts in Italy with error messages in the POS app, which helps store associates identify and resolve problems.
- **[Known Issues & Restrictions - Italy](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_known_issues_and_rstrictions_italy.htm&release=264.0.0&type=5)**  
    Understand the limitations in Point of Sale for printing receipts in offline mode, including different order scenarios and restrictions.