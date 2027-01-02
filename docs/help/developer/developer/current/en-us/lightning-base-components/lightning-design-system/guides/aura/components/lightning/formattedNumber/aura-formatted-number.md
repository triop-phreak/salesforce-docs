---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90a592e53967e2763eb0b091092556d03a0df4eb4105a422aea61ac1f5a872c3
title: Formatted Number
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/formattedNumber/aura-formatted-number.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-formatted-number.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58adb65ade8c2b13265f1f0754fe24cd90fd8ebea37e508889bbb0451f87daab
products:
  - Salesforce Platform
---

# Formatted Number

**`lightning:formattedNumber`**

Displays formatted numbers for decimals, currency, and percentages.

For Aura components only. For LWC development, use [`lightning-formatted-number`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-formatted-number.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:formattedNumber` component displays formatted numbers for decimals, currency, and percentages. This component uses the [Intl.NumberFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/) JavaScript object to format numerical values. The locale set in your Salesforce user settings determines where to display spaces, commas, and periods in numbers, and the currency used by default. See the _Usage Considerations_ section for limitations in some locales.

The component has several attributes that specify how number formatting is handled in your app. Among these attributes are `minimumSignificantDigits` and `maximumSignificantDigits`. Significant digits refer to the accuracy of a number. For example, 1000 has one significant digit, but 1000.0 has five significant digits. By default, `lightning:formattedNumber` displays the value 1000.0 as 1000. To display the decimal and trailing zero, set `minimumSignificantDigits` to 5.

```html
<aura:component>

  <lightning:formattedNumber value="1000.0" minimumSignificantDigits="5" />

</aura:component>
```

Customize the number of decimal places displayed using `maximumFractionDigits` and `minimumFractionDigits`.

Decimal numbers default to 3 decimal places. This example returns `1234.568`.

```html
<aura:component>

  <lightning:formattedNumber value="1234.5678" />

</aura:component>
```

To display all four decimal places, add the attribute `minimumFractionDigits="4"`. This example returns `1234.5678`.

```html
<aura:component>

  <lightning:formattedNumber value="1234.5678" minimumFractionDigits="4" />

</aura:component>
```

## Working with Currencies

Currency numbers default to 2 decimal places. In this example, the formatted number displays as \$5,000.00.

```html
<aura:component>

  <lightning:formattedNumber value="5000" style="currency" currencyCode="USD" />

</aura:component>
```

The `currencyDisplayAs` attribute changes the currency display to use the `symbol`, `code`, or `name` of the currency.

To change the number of decimal places, use one or both of the `minimumFractionDigits` and `maximumFractionDigits` attributes.

This example renders `¥4,000`, using `minimumFractionDigits="0"` to prevent display of decimals.

```html
<aura:component>

  <lightning:formattedNumber
    value="4000"
    style="currency"
    currencyCode="JPY"
    minimumFractionDigits="0"
  />

</aura:component>
```

This example renders `KWD 500.000`, using `minimumFractionDigits` to ensure three decimal places are displayed.

```html
<aura:component>

  <lightning:formattedNumber
    value="500"
    style="currency"
    currencyCode="KWD"
    minimumFractionDigits="3"
  />

</aura:component>
```

## Working with Percentages

Specify `style="percent"` to display the value multiplied by 100 as a percent value. Percentages default to 0 decimal places, with rounding. In this example, the formatted number displays as 50%.

```html
<aura:component>

  <lightning:formattedNumber value="0.503" style="percent" />

</aura:component>
```

To preserve the decimal points, use the `maximumFractionDigits` attribute. In this example, the formatted number displays as 50.3%.

```html
<aura:component>

  <lightning:formattedNumber value="0.503" style="percent" maximumFractionDigits="1" />

</aura:component>
```

To display the value as-is without multiplying it by 100, specify `style="percent-fixed"`. In this example, the formatted number displays as 1% because decimal places are not displayed by default and the value is rounded.

```html
<aura:component>

  <lightning:formattedNumber value="0.503" style="percent-fixed" />

</aura:component>
```

Add the attribute `maximumFractionDigits="3"` to display the percentage as 0.503%.

```html
<aura:component>

  <lightning:formattedNumber value="0.503" style="percent-fixed" maximumFractionDigits="3" />

</aura:component>
```

## Work with Large Numbers

To prevent precision loss when working with large numbers with more than 15 or 16 digits, specify the numbers as a string.

```html
<aura:component>

  <aura:attribute name="balance" type="Decimal" />

  <aura:handler name="init" value="{!this}" action="{!c.doInit}" />

  <lightning:formattedNumber value="{!v.balance}" style="currency" currencyCode="USD" />

</aura:component>
```

When you specify the number in JavaScript without using a string, the component renders `$123,456,789,012,345,680.00`, which is a loss in precision.

```javascript
// Don't do this
// Large numbers result in precision loss
({
  doInit: function (cmp) {
    var num = 123456789012345678;
    cmp.set("v.balance", num);
  },
});
```

To prevent precision loss for large numbers, use a string instead.

```javascript
// Do this instead
// Specify a large number using a string
({
  doInit: function (cmp) {
    var str = "123456789012345678";
    cmp.set("v.balance", str);
  },
});
```

## Usage Considerations

The locale set in your Salesforce user preferences determines how numbers are formatted. Some locales such as the Arabic (Lebanon) and Bangla (Bangladesh) locales also specify a numeral system other than the Hindu-Arabic numerals 0-9. The org permission “Show Hindu-Arabic Numbers” is intended to override a locale's default numerals. However, `lightning:formattedNumber` displays the locale's default numerals even when this permission is enabled in your org. See [Supported Number, Name, and Address Formats (ICU)](https://help.salesforce.com/articleView?id=admin_supported_locales.htm).

To display your numbers correctly when the permission is enabled, use the `$A.localizationService.formatNumber()` JavaScript API. See [AuraLocalizationService](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/ref_jsapi_AuraLocalizationService.htm).



**Specifications**



