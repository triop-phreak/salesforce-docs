---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4474971b3debf48d8ee86a366f6fdcb30886dbd780f3cc5ea31a3beb6d221cb7
title: Customize the Sales Org Language Picklists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_customize_languages_salesorg_picklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_customize_languages_salesorg_picklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56ba1b1f0ae805d9623d4738456dbf69851f74d81ae96d56674123899bd8a275
description: To select languages in Sales Org, add them to the Sales Org picklist. Customize the picklist if the languages don't align with the Salesforce supported languages.
products:
  - Consumer Goods
release: "264"
---
# Customize the Sales Org Language Picklists

To select languages in Sales Org, add them to the Sales Org picklist. Customize the picklist if the languages don't align with the Salesforce supported languages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

1. From Setup, click **Object Manager**.
2. In the Quick Find box, enter Sales Organization, and then select **Sales Organization**.
3. Click **Fields & Relationships**.
4. In the Quick Find box, enter Language.
5. Select the appropriate language link.
6. Click **New**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)
    
    Note Add languages which are a part of Salesforce supported languages. Upload the locale file of the language in Visual Studio (VS) Code Based Modeler for Consumer Goods Cloud.
7. Enter one or more language codes. Match the two-character language code (API Value) with the language code of the locale file uploaded.
8. Click **Save**.

Languages added to the picklist are available for selection in the language fields in Sales Org.

#### See Also

- [Consumer Goods Cloud Supported Languages](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_supported_languages.htm&type=5&language=en_US)