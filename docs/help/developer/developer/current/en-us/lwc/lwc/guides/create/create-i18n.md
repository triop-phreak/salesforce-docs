---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ede7e31471d2614de0a573fbd19d6638ea5ed6d0ca587892cee372a4c2cc8e67
title: Access Internationalization Properties
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-i18n.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-i18n.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 999bf4da2c0a73a35bfbfbb1e533325b262d3a2f9370a84ed250d69461b34fe6
products:
  - Salesforce Platform
---
# Access Internationalization Properties

Import internationalization properties from the `@salesforce/i18n` scoped module. LWC provides internationalization properties that you can use to adapt your components for users worldwide, across languages, currencies, and timezones.

In a single currency organization, Salesforce administrators set the currency locale, default language, default locale, and default time zone for their organizations. Users can set their individual language, locale, and time zone on their personal settings pages.

We recommend that you use base components like `lightning-input` and `lightning-formatted-time` as they adapt automatically to the language, locale, and time zone settings of the Salesforce org they run in. For more information, see the [Component Reference](https://developer.salesforce.com/docs/platform/lightning-component-reference/).

To internationalize your own components so that they also adapt, use the internationalization properties.

```javascript
import internationalizationPropertyName from @salesforce/i18n/internationalizationProperty
```

- `internationalizationPropertyName`—A name that refers to the internationalization property.
- `internationalizationProperty`—An internationalization property.

The property values are returned for the current user.

| Internationalization Property    | Description                                                                                            | Sample Value                                                                                |
| -------------------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| `lang`                           | Language                                                                                               | `en-US`                                                                                     |
| `dir`                            | Direction of text                                                                                      | `ltr`                                                                                       |
| `locale`                         | Locale                                                                                                 | `en-CA`                                                                                     |
| `defaultCalendar`                | Default calendar format based on locale                                                                | `Gregorian`                                                                                 |
| `defaultNumberingSystem`         | Default numbering system based on locale                                                               | `latn`                                                                                      |
| `calendarData`                   | Calendar formats for the user’s locale                                                                 | `gregorian: {dayPeriods : {...}, days: {...}, eras: {...}, months: {...}, quarters: {...}}` |
| `currency`                       | Currency code                                                                                          | `CAD`                                                                                       |
| `firstDayOfWeek`                 | First day of the week                                                                                  | `1`                                                                                         |
| `isEasternNameStyle`             | Specifies if a name follows Eastern style, for example, `last name first name [middle] [suffix]`       | false                                                                                       |
| `common.calendarData`            | Supplementary calendar data for common calendar formats. The value is determined by `defaultCalendar`. | `gregorian:{calendarSystem:'solar',eras:{'0':{_end:'0-12-31'},'0':{_end:'1-01-01'}}}`       |
| `common.digits`                  | Unicode characters for numerical values                                                                | `0123456789`                                                                                |
| `dateTime.shortDateFormat`       | Short style date format                                                                                | `MM/dd/yyyy`                                                                                |
| `dateTime.mediumDateFormat`      | Medium style date format                                                                               | `MMM d, yyyy`                                                                               |
| `dateTime.longDateFormat`        | Long style date format                                                                                 | `MMMM d, yyyy`                                                                              |
| `dateTime.shortDateTimeFormat`   | Short style datetime format                                                                            | `MM/dd/yyyy h:mm a`                                                                         |
| `dateTime.mediumDateTimeFormat`  | Medium style datetime format                                                                           | `MMM d, yyyy h:mm:ss a`                                                                     |
| `dateTime.longDateTimeFormat`    | Long style datetime format                                                                             | `MMMM d, yyyy ‘at’ h:mm:ss a * z`                                                           |
| `dateTime.shortTimeFormat`       | Short style time format                                                                                | `h:mm a`                                                                                    |
| `dateTime.longTimeFormat`        | Long style time format                                                                                 | `h:mmss a`                                                                                  |
| `number.currencyFormat`          | Currency format                                                                                        | `#, ##0.00`                                                                                 |
| `number.currencySymbol`          | Currency symbol                                                                                        | `$`                                                                                         |
| `number.decimalSeparator`        | Decimal separator                                                                                      | `.`                                                                                         |
| `number.exponentialSign`         | Exponential symbol                                                                                     | `E`                                                                                         |
| `number.groupingSeparator`       | Grouping separator                                                                                     | `,`                                                                                         |
| `number.infinity`                | Infinity symbol                                                                                        | `∞`                                                                                         |
| `number.minusSign`               | Minus sign symbol                                                                                      | `-`                                                                                         |
| `number.nan`                     | String for “Not a number”                                                                              | `NaN`                                                                                       |
| `number.numberFormat`            | Number format                                                                                          | `#, ##0.###`                                                                                |
| `number.perMilleSign`            | Per mille symbol                                                                                       | `‰`                                                                                         |
| `number.percentFormat`           | Percent format                                                                                         | `#, ###0%`                                                                                  |
| `number.percentSign`             | Percent sign symbol                                                                                    | `%`                                                                                         |
| `number.plusSign`                | Plus sign symbol                                                                                       | `+`                                                                                         |
| `number.superscriptExponentSign` | Superscript exponent symbol                                                                            | `×`                                                                                         |
| `showJapaneseCalendar`           | Specifies whether to show dates in the Japanese Imperial calendar format                               | false                                                                                       |
| `timeZone`                       | Time zone                                                                                              | `America/Los_Angeles`                                                                       |

**note:** For LWR sites, the `lang` and `locale` are mapped to the language configured for the site, and `timeZone` is determined by the browser’s timezone rather than the user’s personal settings.
Additionally, `currency`, `number.currencySymbol`, and `number.currencyFormat` are unsupported.
If the site or org language configurations are updated, you must republish the site.

## Internationalization Value Formatting

Values returned by an internationalization property correspond to the formatting described by the [Unicode Locale Data Markup Language (LDML)](http://www.unicode.org/reports/tr35/). For example, `common.calendarData` follows the [Calendar Data LDML specification](https://unicode-org.github.io/cldr/ldml/tr35-dates.html#Calendar_Data).

## Example: Format a Date Into a Localized String

Dates are formatted differently in different languages. For example, the US uses Month, Day, Year, like 2/15/19. The United Kingdom uses Day, Month, Year, like 15/2/19.

To format a date according to the user’s language, import the user’s locale from the `@salesforce/i18n/locale` module. To format the date, use the JavaScript [Internationalization API](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat).

```javascript
// formatDate.js
import { LightningElement } from "lwc";
import LOCALE from "@salesforce/i18n/locale";

export default class FormatDate extends LightningElement {
  date = new Date(2020, 6, 7);
  formattedDate = new Intl.DateTimeFormat(LOCALE).format(this.date);
}
```

```html
<!-- formatDate.html -->
<template> {formattedDate} </template>
```

Alternatively, use the [`lightning-formatted-date-time`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-formatted-date-time) base component for date and time formatting.

## Example: Format a Number Into a Localized Currency String

This example uses the `locale` and `currency` properties to format a number into a localized currency string.

```javascript
// formatNumber.js
import { LightningElement } from "lwc";
import LOCALE from "@salesforce/i18n/locale";
import CURRENCY from "@salesforce/i18n/currency";

export default class FormatNumber extends LightningElement {
  number = 123456.78;
  formattedNumber = new Intl.NumberFormat(LOCALE, {
    style: "currency",
    currency: CURRENCY,
    currencyDisplay: "symbol",
  }).format(this.number);
}
```

```html
<!-- formatNumber.html -->
<template> {formattedNumber} </template>
```

The `Intl.NumberFormat` object defines the currency output. For a user's given locale, display the numerical value as currency and provide the localized currency symbol.

Alternatively, use the [`lightning-formatted-number`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-formatted-number/) base component for number, currency, and percentage formatting.

## Set HTML Attributes

To bind internationalization properties to HTML attributes, store them as private properties in your component's JavaScript file. Here, `lang` determines the user's language and `dir` specifies the direction that the text displays in HTML.

```javascript
// languageExample.js
import { LightningElement } from "lwc";
import LANG from "@salesforce/i18n/lang";
import DIR from "@salesforce/i18n/dir";

export default class LanguageExample extends LightningElement {
  lang = LANG;
  dir = DIR;
}
```

In your HTML template, reference the values with `{property}`.


```html
<!-- languageExample.html -->
<template>
  <p lang={lang} dir={dir}><!-- Localized text in a paragraph --></p>
</template>
```

**See Also**

- [_Salesforce Help_: Select Your Language, Locale, and Currency](https://help.salesforce.com/articleView?id=admin_language_locale_currency.htm)
- [@salesforce Modules](https://developer.salesforce.com/docs/platform/lwc/reference/reference-salesforce-modules.md)
- [Unicode Locale Data Markup Language (LDML)](https://unicode-org.github.io/cldr/ldml/tr35.html)
- [Translate Picklist Labels](https://developer.salesforce.com/docs/platform/lwc/reference/wire-adapters/reference-wire-adapters-picklist-values.md#translate-picklist-labels)
