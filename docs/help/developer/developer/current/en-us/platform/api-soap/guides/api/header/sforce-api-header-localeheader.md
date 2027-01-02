---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 267442b6dd5082d7338bc51855d1daa23fc20ec3addb63a82f7a2b66330a8d1c
title: LocaleOptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/header/sforce-api-header-localeheader.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-header-localeheader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 073147d7d3356e7231549edaac2bad6c14be5e5cecb9264c512c9138fceca08d
products:
  - Salesforce Platform
---

# LocaleOptions

Specifies the language of the labels returned.

## API Calls

[`describeSObject()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-describesobject.md), [`describeSObjects()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-describesobjects.md), [`describeDataCategoryGroups()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-describedatacategorygroups.md#describedatacategorygroups), [`describeDataCategoryGroupStructures()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-describedatacategorygroupstructures.md#describedatacategorygroupstructures)

## Fields

### `language`

**Type:** string

**Description:** Specifies the language of the labels returned. The value must be a valid user locale (language and country), such as `de_DE` or `en_GB`. For more information on locales, see the [`Language`](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_categorynodelocalization.htm#languagelocalekey_desc) field on the CategoryNodeLocalization object.

## Sample Code—Java

This sample sets the `LocaleOptions` header to the locale of the logged-in user, and then performs a describe on Account.



```codesegment
public void localeOptionsExample() {
  try {
    connection.setLocaleOptions("en_US");
    connection.describeSObject("Account");
  } catch (ConnectionException ce) {
    ce.printStackTrace();
  }
}

```
