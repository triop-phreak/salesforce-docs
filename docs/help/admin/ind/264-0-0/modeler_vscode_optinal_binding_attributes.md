---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bbf156e742f4b57de59e78d6484aafc4477e34ac1898ba81ee50ba3831ad62d
title: Optional Binding Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_optinal_binding_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_optinal_binding_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 619657f45a8654540d5b3e745004c7bb5531fda4989520102915352f6e6d86ac
description: Use optional attributes in macros to define the typical bindings for the repetitive variables in the each and correlation nodes.
products:
  - Consumer Goods
release: "264"
---
# Optional Binding Attributes

Use optional attributes in macros to define the typical bindings for the repetitive variables in the each and correlation nodes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

Include these optional attributes as part of macros path to define the typical bindings for the repetitive variables in the each and correlation nodes:

- Toggles
- Number format
- Date and time format

## Toggle

The `toggleId` (domain id) and `toggleField` attributes define a macro path to toggle. The labels and the toggle values are bound to the locale of the user logged into the Consumer Goods offline mobile app. You cannot toggle an `ImageId`. For example, `<td bold="true">{{Declarations::header.luDeliveryRecipient.countryState;toggleId=DomCountryState; toggleField=shortText}}</td>`.

## Number Format

The `numberFormat` attribute defines the format of a number in a macro path. This attribute is similar to the formatV2. For more information, refer formatV2 attribute. For example, `<td alignment="right">{{.basePriceReceipt; numberFormat=8.2}}</td><td alignment="right">{{.grossValueReceipt; numberFormat=8.2}}</td>`.

## Date and Time Format

The `dateTimeFormat` attribute defines the format of date and time. By default, this attribute uses the formatting defined for the following keys, available in `DateFormats` in the Localizations section in the locale contract:

- date
- dateTime
- time
- shortDate

These keys are case sensitive. The changes that you make in the DateFormats section affects the UI, not the underlying data, which retains the formatting of the default locale. This allows the date and time format in the PDF print documents to be shown based on the locale. If these special keys aren’t defined in the referenced locale contract, the print engine applies the internal fallback.

This example describes how to refer to the localized date and time format defined in the locale contract with the dateTimeFormat attribute. In these bindings, the `Date` and the `DateTime` attribute values reflect the format mentioned in the locale contract.

```
{{Declarations::order.deliveryDate; dateTimeFormat=Date}}
{{Declarations::order.deliveryDate; dateTimeFormat=DateTime}}
```

Some points to consider when defining the `datetimeFormat` attribute:

- You can use the blank space or these special characters as separators in the datetimeFormat attribute \[:, /, -, .\].
- The strings of the format options (for example, dddd) in the datetimeFormat attribute can’t be translated.
- If the defined macro value for the datetimeFormat isn’t in the ANSI or the ISO 8601 format, the result is shown as ###.
- If the defined format string contains an invalid character (other than the prescribed format strings), the result is shown as ###.
- The datetimeFormat attribute supports additional formats. For more information, see Additional Date and Time Formats.