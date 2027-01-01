---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1ab136d7c8057283c1f979b45e94ad770f33327c8436e676c537782b9bf6fa3
title: Offline Data Security
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_offline_data_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_offline_data_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2211993add593c26d452a424967dff89cca05cb5ec933166884d963c0cff9b6c
description: Understand how Point of Sale (POS) secures your data when processing orders offline.
products:
  - Commerce
release: "264"
---
# Offline Data Security

Understand how Point of Sale (POS) secures your data when processing orders offline.

POS stores data for processing offline orders.

  
| Entity | Storage | Lifecycle |
| --- | --- | --- |
| Orders | Encrypted\* | Deleted after Server Sync |
| Product | Plain Text | Refreshes periodically based on configuration |
| Taxes | Plain Text | Refreshes periodically based on configuration |
| Promotions | Plain Text | Refreshes periodically based on configuration |
| Offline Activity | Plain Text | Deleted after server sync |
| Cash Drawer Activity | Plain Text | Deleted after server sync |
| Fiscal Data | Plain Text | Deleted after server sync |
| Mobile Configuration | Encrypted\* | Refreshes periodically based on configuration |
| Store Configuration | Encrypted\* | Refreshes periodically based on configuration |
| Store Associate Credentials | Hashed (Hashed passwords are from server response) | Refreshes periodically based on configuration |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note \*Encrypted: AES 256 Encryption using RNCryptor library v 5.1.0. This library's last update was in 2019, when Swift 5 was introduced (last major version upgrade for the language).