---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27b8d08dfcf53e225733b681308db9586337c11aa77df7669e43efef493d724b
title: Supported Languages for the Consumer Goods Offline Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_supported_languages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_supported_languages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3487e1107e5361e32358940f169ee87d14ce3346efccf020042a3a16b71750c
description: Customize the language picklist for the sales organization object and add the languages that the picklist values can be translated in.
products:
  - Consumer Goods
release: "264"
---
# Supported Languages for the Consumer Goods Offline Mobile App

Customize the language picklist for the sales organization object and add the languages that the picklist values can be translated in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Unlimited</strong> and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

Salesforce supports five-character locale codes for languages. For example, en\_AU. But the Consumer Goods Cloud Offline Mobile app supports only two-character language codes. We’ve mapped some of the five-character locale codes to two-character language codes and you can use the two-character language code to identify the locale file to be uploaded from Static Resources.

Here are the languages supported by the Consumer Goods Cloud Offline Mobile app.

 
| Language | Code |
| --- | --- |
| Portuguese (Brazil) | br |
| German | de |
| English | en |
| Spanish | es |
| French | fr |
| English (UK) | gb |
| Italian | it |
| Japanese | ja |
| Spanish (Mexico) | mx |
| Norwegian | no |

You might encounter these limitations when using translations in the Consumer Goods Cloud offline mobile app

- Template data that is provided with the managed package doesn’t come with built-in translations.
- The End User License Agreement, Order Form Supplement for iOS, and installation messages aren’t translated.
- If your company's default language does not match one of the languages in the sales organization, all UI labels are displayed in the language set in the Language1 field in the Sales Org.
- The data for templates, such as order templates and product templates, is translated if the language fields of the respective objects match those of the sales organization.

Here are the languages supported by the Consumer Goods Cloud Offline Mobile app that are currently in Beta.

 
| Language | Code |
| --- | --- |
| Danish | da |
| Finnish | fi |
| Hungarian | hu |
| Indonesian | in |
| Korean | ko |
| Dutch | nl |
| Portuguese (European) | pt |
| Russian | ru |
| Swedish | sv |
| Thai | th |
| Chinese (Traditional) | tw |
| Vietnamese | vi |
| Chinese (Simplified) | zh |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important :_The UI label translation is a Beta Service for Chinese (Simplified), Chinese (Traditional), Danish, Dutch, Finnish, Hungarian, Indonesian, Korean, Portuguese (European), Russian, Swedish, Thai, Vietnamese. Any use of the Beta Service is subject to the Beta Services Terms. See [Agreements and Terms](https://www.salesforce.com/company/legal/customer-agreements/)._

#### See Also

- [Salesforce Supported Languages](https://help.salesforce.com/s/articleView?id=xcloud.faq_getstart_what_languages_does.htm&type=5&language=en_US)
- [Select Languages for Your Org](https://help.salesforce.com/s/articleView?id=xcloud.admin_select_languages_for_your_org.htm&type=5&language=en_US)