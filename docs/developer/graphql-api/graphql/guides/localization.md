---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f348a963678bae9d1de9e76db96cc8eb83cdd86e783971391ec0b3bdf3ba5ed
title: Localize Responses with the Accept-Language Header
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/graphql-api/graphql/guides/localization.md
canonical_url: https://developer.salesforce.com/docs/platform/graphql/guide/localization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e330524d7b691f99d6c1e89d55bf0a8f9822ffab0b365e6ab0d2bcb2291b11c3
products:
  - Salesforce Platform
---
# Localize Responses with the Accept-Language Header

| AVAILABLE API VERSION                          |
| ---------------------------------------------- |
| API v68.0 and later                            |
| `recordLayouts` support in API v69.0 and later |

To return labels in a specific language, send the `Accept-Language` HTTP header with your GraphQL API request. Use the header to localize labels for all the fields in a request without adding a `locale` argument to each field.

GraphQL API determines the language for labels in this order.

1. The `locale` argument in the query, for fields that support it, such as `objectInfos` and `platform.labels`
2. The language in the `Accept-Language` header
3. The calling user’s language setting

If you don’t send the `Accept-Language` header, GraphQL API returns labels in the user’s language.

## Header Format

Set the `Accept-Language` header to a single [locale](https://help.salesforce.com/s/articleView?id=xcloud.admin_supported_locales.htm) string, for example, `fr` or `zh_CN`.

## Send the Accept-Language Header

This curl request returns the Account object’s field labels and the `greeting` custom label in French.

```bash
curl --location --request POST 'https://lng-dev-ed.my.salesforce.com/services/data/v69.0/graphql' \
-H 'Authorization: Bearer YourAccessToken' \
-H 'Content-Type: application/json' \
-H 'Accept-Language: fr' \
-d '{ "query": "query { uiapi { objectInfos(apiNames: [\"Account\"]) { fields { ApiName label } } platform { labels(names: [\"greeting\"]) { name value resolvedLocale wasFallback } } } }" }'
```

Here’s the query from the request.

```
query {
  uiapi {
    objectInfos(apiNames: ["Account"]) {
      fields {
        ApiName
        label
      }
    }
    platform {
      labels(names: ["greeting"]) {
        name
        value
        resolvedLocale
        wasFallback
      }
    }
  }
}
```

The response includes labels in French.

```
{
  "data": {
    "uiapi": {
      "objectInfos": [
        {
          "fields": [
            {
              "ApiName": "Name",
              "label": "Nom du compte"
            }
          ]
        }
      ],
      "platform": {
        "labels": [
          {
            "name": "greeting",
            "value": "Bonjour",
            "resolvedLocale": "fr",
            "wasFallback": false
          }
        ]
      }
    }
  },
  "errors": []
}
```

To send the header from a client such as Altair GraphQL Client or Postman, add `Accept-Language` as a request header. See [Quick Starts](https://developer.salesforce.com/docs/platform/graphql/guide/get-started.md).

## Override the Header in a Query

A `locale` argument in the query takes precedence over the `Accept-Language` header for that field. Use the argument when a single request needs labels in more than one language.

In this example, the request sends `Accept-Language: fr`. The `objectInfos` field returns German field labels because its `locale` argument is `de`. The `labels` field has no `locale` argument, so it returns French labels.

```
query {
  uiapi {
    objectInfos(apiNames: ["Account"], locale: "de") {
      fields {
        ApiName
        label
      }
    }
    platform {
      labels(names: ["greeting"]) {
        value
        resolvedLocale
      }
    }
  }
}
```

These fields accept a `locale` argument.

- `objectInfos`: The `locale` argument also applies to the record type names and picklist value labels nested in the response. See [Get Object Metadata](https://developer.salesforce.com/docs/platform/graphql/guide/query/query-objectinfo.md).
- `platform.labels`: See [labels Field](https://developer.salesforce.com/docs/platform/graphql/guide/query/platform.md#labels-field).

The `platform.i18n` and `recordLayouts` fields don’t have a `locale` argument. For these fields, you can’t override the `Accept-Language` header in the query. These fields use the header’s language. If the request doesn’t include the header, these fields use the user’s language.

## Fields That Use the Accept-Language Header

When you send the `Accept-Language` header, these fields return values in the header’s language.

| Field             | Localized Values                                                                                                                         | Available API Version |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `objectInfos`     | Field labels, relationship labels, record type names (`recordTypeInfos.name`), and picklist value labels, including `defaultValue.label` | API v68.0 and later   |
| `platform.labels` | Custom and standard label values                                                                                                         | API v68.0 and later   |
| `platform.i18n`   | Language (`lang`), text direction (`dir`), and localized calendar names, such as month and day names (`calendarData`)                    | API v68.0 and later   |
| `recordLayouts`   | Section headings (`heading`), layout item labels, custom link component labels, and save option labels                                   | API v69.0 and later   |

## Fields That Don’t Use the Accept-Language Header

The `Accept-Language` header specifies a language, not a region. Fields that return region-specific data continue to use the calling user’s locale setting, regardless of the header. These fields use the user’s locale setting.

- `Field.format` in `objectInfos`
- `platform.i18n` fields: `locale`, `currency`, `timeZone`, `firstDayOfWeek`, `defaultCalendar`, `defaultNumberingSystem`, `dateTime`, `number`, and `common`, including `common.calendarData`

These `recordLayouts` fields don’t return localized display text.

- `label` on `FieldLayoutComponent` returns the field’s API name.
- `placeholder` on `ReportLayoutComponent` returns a token for embedding a chart.

**note:** To get formatting data for a different locale, change the user’s locale setting. The `Accept-Language` header affects only the language of labels.

## Considerations

- The language must be active in your org. If the header specifies a language that isn’t active, or if the header value isn’t a valid locale string, GraphQL API ignores the header and returns labels in the user’s language. The request doesn’t return an error.
- GraphQL API ignores the header in orgs with only one active language.
- If a translation isn’t available for a label, GraphQL API returns the label in a fallback language. To check which language `platform.labels` uses, query the `resolvedLocale` and `wasFallback` fields. See [labels Field](https://developer.salesforce.com/docs/platform/graphql/guide/query/platform.md#labels-field).
