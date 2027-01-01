---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71aa9cc563c05a76cd10268e3724bbe0c64f05b74199dee648f60b0e6e47f7fa
title: Install and Configure Salesforce CPQ for Advertising Sales Management Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_install_cpq_for_billing_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_install_cpq_for_billing_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7caa60ffbf2d936ecc4b8561e96ac535484222f510c0869a88e53dbf12f0304d
description: Salesforce Billing is an add-on package that leverages Salesforce Configure, Price, Quote (CPQ).
products:
  - Media
release: "264"
---
# Install and Configure Salesforce CPQ for Advertising Sales Management Integration

Salesforce Billing is an add-on package that leverages Salesforce Configure, Price, Quote (CPQ).

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: all editions |

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To access Media Cloud advanced features: | MediaCloudPlus Runtime |

Before you can install the Salesforce Billing package from Salesforce Revenue Cloud, install the Salesforce CPQ package. This is necessary because Salesforce Billing requires Salesforce CPQ components to be installed in your org. See [Install or Upgrade Salesforce CPQ](https://help.salesforce.com/s/articleView?id=sales.cpq_install_cpq_package.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note Ensure that you have the CpqIntegration license. Also, the Salesforce Configure, Price, Quote (CPQ) package, Salesforce Industries Communications, Media, and Energy (CME) package, and the Salesforce Billing package might exhaust your org's CustomForeignKey Limit if it is less than 40. Therefore, ensure that your org has a CustomForeignKey Limit of more than 40.

1. From your package installation link, click **Continue**.
2. Choose the security level to grant to users, and click **Install**.
3. Select the option to approve access to third-party websites and click **Continue**. You will receive an email notification after the installation is complete.
4. Authorize the Salesforce CPQ calculator.
    1. From Setup, enter Installed Packages, and click **Installed Packages**.
    2. Find Salesforce CPQ and click **Configure**.
    3. Click the Pricing and Calculation tab.
    4. Click **Authorize New Calculation Service**.
5. Assign permission set licenses to your users.
6. Set the following Salesforce CPQ package settings under Subscriptions and Renewals: If your org uses Percent of Total products that cover assets, the PoT Renewals (Contracting from Orders) setting must not be selected. The Subscription Team Unit field must have a value of Month.

**See Also**

[Install or Upgrade Salesforce CPQ](https://help.salesforce.com/s/articleView?id=sales.cpq_install_cpq_package.htm&type=5&language=en_US)

[Package install links to upgrade or install Salesforce CPQ and Salesforce Billing](https://help.salesforce.com/s/articleView?id=000313108&type=1&language=en_US)