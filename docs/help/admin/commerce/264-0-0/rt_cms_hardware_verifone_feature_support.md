---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 528029c7ddf2af0b37d3bc9f98d50344ab73985fdbc1134256f7782e7ebc48a5
title: "Verifone Payments: Feature Support"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_verifone_feature_support.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_verifone_feature_support.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5f143bf2b82b01eb407296e8db2f9f2f3a4a277c13e063a515ce9ae56ff24c6
description: View a comprehensive list of supported features for Verifone Payments integration with Point of Sale, so you can decide if it fits your business needs. See which POS versions support transaction payment capture, terminal payment cancellation, refunds, and other functions.
products:
  - Commerce
release: "264"
---
# Verifone Payments: Feature Support

View a comprehensive list of supported features for Verifone Payments integration with Point of Sale, so you can decide if it fits your business needs. See which POS versions support transaction payment capture, terminal payment cancellation, refunds, and other functions.

## Supported Features

 
| Feature | POS Version and Documentation Link |
| --- | --- |
| Transaction Payment Capture: |   |
| CHIP Insert | Version: 9.1.2 and later Offline Support: no |
| Contactless Chip / Apple Pay | Version: 9.1.2 and later Offline Support: no |
| Cancel Payment From Terminal | Version: 9.1.2 and later Offline Support: no |
| Cancel Payment From POS App | Version: 9.1.2 and later Offline Support: no |
| Unreferenced Refund From Terminal | Version: 9.1.2 and later Offline Support: no |
| Authorize Without Capture Payments for Online Orders | Version: 9.1.2 and later Offline Support: no |
| Partial Capture | Version: 9.1.2 and later Offline Support: no |
| Virtual Receipt | Version:9.4.1 Offline Support: no |
| Manual Entry of Card Details for Payment | Version:9.4.1 Offline Support: no |
| Terminal Inputs for Textfields and Checkboxes | Version: 9.5.1 Offline Support: yes |
| Store and Forward Offline Transactions (Sale/Return) | Version: 9.5.1 Offline Support: yes |
| Gift Cards via Terminal | Version: 9.5.1 Offline Support: no |
| Terminal Discovery With Terminal Management (1:N Topology) | Version: 9.5.1 Offline Support: yes |
| DCC Support for Other Currency Payments | Version: 9.9.1 Offline Support: no |
| Pay By Link (PBL) | Version: 9.10.1 and later Offline Support: no |

## POS Platform Features Not Supported by Verifone

In this section, we outline the features that are supported in Point of Sale but not supported by the Verifone Payments platform.

 
| Features | Verifone Payments Feature Release Date |
| --- | --- |
| Monitor Payment status with Webhook | TBD |
| AliPay, WeChat Pay | TBD |
| Binding with Beacons | TBD |
| Store and Forward EMV | TBD |
| Standalone Transactions | TBD |
| Tap To Pay | TBD |
| Partial Payments | TBD |

## Verifone Flex Supported Countries and Payment Providers

The table below lists the countries where Verifone Flex is supported, along with the corresponding Payment Service Providers (PSPs).

 
| Country | Payment Service Providers |
| --- | --- |
| Argentina | Payway |
| Brazil | Rede / Redecard |
| Chile | Niubiz |
| Columbia | Redeban / Bacolombia |
| Mexico | NetPay / Banamex |
| Panama | BAC |
| Peru | Transbank |
| USA | Aurus |

## Frequently Asked Questions (FAQs)

- Does Verifone Flex support Union Pay?
    - Yes, our integration supports UnionPay.
- Does Verifone Flex support FIS and BNPP in the UK?
    - FIS = WorldPay, and this is supported. BNPP was confirmed as BNP Paribas, which is not supported.
    - Additional acquirers support in the UK:
        - Barclays
        - Global
        - Elavon