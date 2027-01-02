---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf20759186e9b06ebf55a9d3146eb763c71c227f61e8ddb0ce83ea6c4193c5c9
title: Widget Localization and Internationalization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/guides/build-rich-ui/hxl-widget-localization-internationalization.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-localization-internationalization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41f91da87da4d485cc1732b0097a8c0a9070b8d5d387e69a1a4a9af08174b205
products:
  - Salesforce Platform
---
# Widget Localization and Internationalization

To make your HXL widget available to a global audience, configure your widgets with localized labels, and format widget data so that it dynamically matches standard data formats in an end-user's given locale.

## Localize Widget Content

When you add text attributes to your widget's configuration file, reference custom labels instead of static text to keep labels consistent and support localization. Store labels and translations in separate files in your Salesforce DX project, and reference the custom labels in your widget's configuration.

### Custom Labels and Translation Files

In a Salesforce DX project, label and translation files can live in any subdirectory of `force-app/main/default`.

In this example, the label file `CustomLabels.labels-meta.xml` lives in `force-app/main/default/labels/`, and the translation file `es.translation-meta.xml` lives in `force-app/main/default/translations/`.

```
myProject/
  force-app/
    main/
      default/
        labels/
          CustomLabels.labels-meta.xml
        translations/
          es.translation-meta.xml
          <localeCode>.translation-meta.xml
        uiWidgets/
          <widgetName>/
            <widgetName>.json
            <widgetName>.uiwidget-meta.xml
            schema.json
        lightningTypes/
          hotelInfo/
            schema.json
            renderer.json
```

For each language you want to translate labels into, create a separate file with a format of `<localeCode>.translation-meta.xml`, where `localeCode` is the locale code of the translation language. For a full list of supported languages and locale codes, see [Translations](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_translations.htm) in the Metadata API developer guide.

In `CustomLabels.labels-meta.xml`, define each label's default `en_US` value.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<CustomLabels xmlns="http://soap.sforce.com/2006/04/metadata">
    <labels>
        <fullName>HXL_ManagedEvent_Venue</fullName>
        <language>en_US</language>
        <protected>false</protected>
        <shortDescription>Event venue label</shortDescription>
        <value>Venue</value>
    </labels>
</CustomLabels>
```

In a `<localeCode>.translation-meta.xml` file, such as `es.translation-meta.xml`, provide the translated value for the same label name.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Translations xmlns="http://soap.sforce.com/2006/04/metadata">
    <customLabels>
        <label>Lugar</label>
        <name>HXL_ManagedEvent_Venue</name>
    </customLabels>
</Translations>
```

When you create a widget with custom labels, you can also reference [custom labels stored in your org](https://help.salesforce.com/s/articleView?id=platform.cl_about.htm) and translated via [Translation Workbench](https://help.salesforce.com/s/articleView?id=platform.workbench.htm). To make sure that labels and translations are accurate when you deploy, you can pull any custom labels and translations from your org into your SFDX project before referencing them in a widget. See the [CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_project_retrieve_start.html) for more information.

### Reference Custom Labels in the Widget Configuration File

In the widget configuration file, localize text attributes by referencing the name of a custom label in your label file. When users view the live widget, it renders in the language that they've selected in their Salesforce org.

This fragment shows a `tile/text` attribute referencing the `HXL_ManagedEvent_Venue` label defined earlier.

```json
{
  "definition": "tile/text",
  "attributes": {
    "text": "{!$Label.c.HXL_ManagedEvent_Venue}",
    "variant": "caption",
    "color": "muted"
  }
}
```

When deployed, labels are translated into every available language defined by the `<localeCode>.translation-meta.xml` files in your project.

Keep these considerations in mind.

- If a widget references a custom label from your org that isn't defined in that org, a message appears noting that the label doesn't exist.
- If an end user's language isn't defined in your SFDX project (no matching `<localeCode>.translation-meta.xml` file), the label falls back to the default value defined in `CustomLabels.labels-meta.xml`.

## Internationalize Widget Data

To internationalize data in widgets, use `$i18n` expressions to access the rendering context's locale settings, and use locale-aware formatting functions to format data values. HXL gets these settings from the profile of the Salesforce user using the live widget, including their locale, language, time zone, and currency.

### `$i18n` Expressions

Use `$i18n` expressions to expose the rendering context's internationalization values to a widget including locale, language, text direction, time zone and currency.

Possible `$i18n` expressions include:

```json
"text": "{!$i18n.locale}"
"text": "{!$i18n.language}"
"text": "{!$i18n.dir}"
"text": "{!$i18n.timeZone}"
"text": "{!$i18n.currency}"
```

Here’s an example of a widget that uses `$i18n` expressions.

```json
{
  "definition": "tile/row",
  "attributes": {
    "gap": "sm",
    "align": "start",
    "justify": "start"
  },
  "children": [
    {
      "definition": "tile/text",
      "attributes": {
        "text": "$i18n.language",
        "variant": "body",
        "weight": "semibold"
      }
    },
    {
      "definition": "tile/text",
      "attributes": {
        "text": "{!$i18n.language}",
        "variant": "body"
      }
    }
  ]
}
```

### Formatting Functions

Several formatting functions take a value from a widget, such as a date, time, or price, and format the value based on an end user's locale settings.

Each function requires the data value as an argument, and several functions also allow optional arguments that further refine the format.

The code snippets in this section are `text` attribute fragments. Each assumes a widget that iterates over records and refers to the current record as `$event`, as shown here.

```json
{
  "definition": "tile/container",
  "meta": {
    "forEach": "{!$attrs.events}",
    "forItem": "$event"
  },
  "children": [
    {
      "definition": "tile/text",
      "attributes": {
        "text": "{!FORMATCURRENCY($event.ticketprice, 'USD')}"
      }
    }
  ]
}
```

#### `FORMATNUMBER`

Formats a number using locale-aware grouping and decimal separators. An optional second argument sets the precision or number of decimal places.

In this example, the function formats the maximum capacity for event attendees.

```json
"text": "{!FORMATNUMBER($event.capacity)}"
```

Given a `capacity` of `250`, this renders as `250` in the `en_US` locale.

#### `FORMATCURRENCY`

Formats a number as currency using the locale and a specified ISO currency code as the second argument.

In this example, the function formats an event ticket price in USD.

```json
"text": "{!FORMATCURRENCY($event.ticketprice, 'USD')}"
```

Given a `ticketprice` of `49.5`, this renders as `$49.50` in the `en_US` locale.

Alternatively, you can reference a `CurrencyIsoCode` field, so the widget displays each record's own currency. This field is available on an entity when [multicurrency](https://developer.salesforce.com/docs/platform/object-reference/guide/field-types.html#currency-field-type) is enabled in the org, letting records of the same type, such as two accounts, hold different currencies.

```json
"text": "{!FORMATCURRENCY($event.ticketprice, $event.currencyIsoCode)}"
```

#### `FORMATPERCENT`

Formats a fraction as a percentage using locale-specific decimal separators. An optional second argument sets the value's sets the precision or number of decimal places.

In this example, the function formats the percentage of guests who have RSVPed to an event.

```json
"text": "{!FORMATPERCENT($event.rsvp)}"
```

Given an `rsvp` fraction of `0.8`, this renders as `80%` in the `en_US` locale.

#### `FORMATDATE`

Formats a date using locale-aware order and separators. An optional second argument controls the date style. Possible values for this style override argument include ‘short,’ ‘medium,’ and ‘long.’ The default value is ‘short.’

In this example, the function formats the event date with the ‘medium’ style.

```json
"text": "{!FORMATDATE($event.date, 'medium')}"
```

Given a `date` of `2026-03-12`, this renders as `Mar 12, 2026` in the `en_US` locale.

#### `FORMATDATETIME`

Formats a date and time together using locale-aware order and separators. An optional second argument controls both the date and time styles. Possible values for this style argument include `short`, `medium`, and `long`. The default value is `short`.

In this example, the function formats the event date and time with the `long` style.

```json
"text": "{!FORMATDATETIME($event.startdatetime, 'long')}"
```

Given a `startdatetime` of `2026-03-12T18:00:00Z`, the widget renders `March 12, 2026 at 11:00:00 AM Pacific Daylight Time` for an end user in the `en_US` locale and `America/Los_Angeles` time zone. The output is converted to the end user's time zone, and the `long` style includes the time zone name.

#### `FORMATTIME`

Formats a time using 12-hour and 24-hour conventions from the locale. An optional second argument controls the time style. Possible values are `short`, `medium`, and `long`. `medium` and `long` styles show hours, minutes, and seconds, and their appearance is identical, while `short` shows only hours and minutes. The default value is `short`.

In this example, the function formats the event’s end time with the default, `short` style.

```json
"text": "{!FORMATTIME($event.end)}"
```

`FORMATTIME` behaves differently depending on the field type you pass it.

- **Time field**: If `end` is a Time custom field type, it has no date or time zone component. It saves the time of day exactly as entered by the user who set it. `FORMATTIME` displays that saved value as-is, regardless of the widget user's time zone. For example, if a user in `America/New_York` sets `end` to `5:00 PM`, a user viewing the widget in `America/Los_Angeles` still sees `5:00 PM`, not the equivalent time in their own time zone. See [Considerations for the Time Custom Field Type](https://help.salesforce.com/s/articleView?id=platform.custom_field_time_overview.htm) for more information.
- **DateTime field**: If `end` is a DateTime field that includes time zone information, `FORMATTIME` converts and displays the time portion in the end user's time zone, but it never shows the time zone name, even in the 'long' style.

Because `FORMATTIME` never displays a time zone name, use `FORMATDATETIME` instead whenever you want end users to see which time zone a time refers to. `FORMATDATETIME` always converts to the end user's time zone and, at the 'long' style, includes the time zone name.

## Example: Combining Localization and Internationalization

Most widgets use localized labels and internationalized data formatting together. In this example, a row pairs a localized label for "Start Date/Time" with the event's start date and time, formatted with `FORMATDATETIME`.

```json
{
  "definition": "tile/row",
  "attributes": {
    "gap": "sm",
    "align": "center",
    "justify": "between"
  },
  "children": [
    {
      "definition": "tile/text",
      "attributes": {
        "text": "{!$Label.c.HXL_ManagedEvent_StartDateTime}",
        "variant": "caption",
        "color": "muted"
      }
    },
    {
      "definition": "tile/text",
      "attributes": {
        "text": "{!FORMATDATETIME($event.startDateTime)}",
        "variant": "body"
      }
    }
  ]
}
```

The first `tile/text` element shows the custom localized label: `HXL_ManagedEvent_StartDateTime` renders in the end user's language using the matching `<localeCode>.translation-meta.xml` file. The second `tile/text` element shows the internationalized value: the `FORMATDATETIME`function formats the raw `startDateTime` value using the end user's locale and time zone.

## See Also

- [Widget Configuration File](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-configuration.md)
- [Widget Schema File](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-schema.md)
- [_Metadata API Developer Guide_: Translations](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_translations.htm)
- [_Salesforce Help_: Custom Labels](https://help.salesforce.com/s/articleView?id=platform.cl_about.htm)
- [_Salesforce Help_: Manage Your Translations](https://help.salesforce.com/s/articleView?id=platform.workbench_overview.htm)
