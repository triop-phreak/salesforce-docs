---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51a878c6f6bf76a3fcce3fb30ac3a392be23c9b8205ac60dd32e755cc9e06937
title: Localization.localize()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_localization_localize.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_localization_localize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fdac3232a51ed78ed15eb74d0c60b3d9ca09831451938ae603d39b52b3e713c
description: Use this function to convert the date and time to the specified format. Consumer Goods Mobile App Framework uses a third-party library for date-time localization. If you request for date time translations, this function returns the formatted date according to the globally set locale. If the specified languageCode isn’t available or loaded, the english locale is set as default. languageCode must be as per ISO 3166 standard.
products:
  - Consumer Goods
release: "264"
---
# Localization.localize()

Use this function to convert the date and time to the specified format. Consumer Goods Mobile App Framework uses a third-party library for date-time localization. If you request for date time translations, this function returns the formatted date according to the globally set locale. If the specified languageCode isn’t available or loaded, the english locale is set as default. languageCode must be as per ISO 3166 standard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- input: Content to be localized.
- type: Type of the content. It can either be date, dateTime, time, or number.
- format: Optional and is used for date-time formatting, if provided.

## Returns

If successful, the function returns localized.