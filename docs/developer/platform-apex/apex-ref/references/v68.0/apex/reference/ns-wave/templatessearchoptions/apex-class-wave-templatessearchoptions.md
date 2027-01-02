---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54843e3cb58a30d634c421a661a3a3d111f3ea3054061a8a8dc1e285d2b8775d
title: TemplatesSearchOptions Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-wave/templatessearchoptions/apex-class-wave-templatessearchoptions.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-wave-templatessearchoptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7f99a6c138d87ee03b7c0b9aedf9f40c3a1b5467fd91d327f9dd2288b22aa15
products:
  - Salesforce Platform
---

# TemplatesSearchOptions Class

The TemplatesSearchOptions class provides optional properties to filter the template collection.

## Namespace

[Wave](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-wave.md)

## Usage

Use TemplatesSearchOptions with `Wave.Templates` class to filter the CRM Analytics template collection returned. For example:


```apex
public static void List<String> getAppTemplates() {
  Wave.TemplateSearchOptions tsOptions = new Wave.TemplatesSearchOptions();
  tsOptions.type = 'app';
  
  Map<String, Object> o = Wave.Templates.getTemplates(tsOptions);
  List<Object> appTemplates = (List<Object>) o.get('templates');
  List<String> names = new List<String>();
  for (Object templateObj : appTemplates) {
    names.add((String) ((Map<String, Object>) templateObj.get('name'));
  }
  return names;
}
```

-   **[TemplatesSearchOptions Properties](#templatessearchoptions-properties)**  


## TemplatesSearchOptions Properties

The following are properties for `TemplatesSearchOptions`.

-   **[filterGroup](#filtergroup)**  


    Specifies the Connect API filter group for CRM Analytics template search options.

-   **[options](#options)**  


    Specifies the template visibility option to filter the CRM Analytics template collection by.

-   **[type](#type)**  


    Sets the template type to filter the CRM Analytics template collection by.


### `filterGroup`

Specifies the Connect API filter group for CRM Analytics template search options.

#### Signature

`public String filterGroup {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Uses the [ConnectFilterGroupEnum](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_filter_groups.htm) values.

#### Example


```apex
Wave.TemplateSearchOptions tsOptions = new Wave.TemplatesSearchOptions();
tsOptions.filterGroup = 'small';
```

### `options`

Specifies the template visibility option to filter the CRM Analytics template collection by.

#### Signature

`public String options {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Uses the `ConnectWaveTemplateVisibilityOptionsEnum` values. Valid values are `CreateApp`, `ViewOnly`, and `ManageableOnly`.

#### Example


```apex
Wave.TemplateSearchOptions tsOptions = new Wave.TemplatesSearchOptions();
tsOptions.options = 'ViewOnly';
```

### `type`

Sets the template type to filter the CRM Analytics template collection by.

#### Signature

`public String type {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Uses the `ConnectWaveTemplateTypeEnum` values. Valid values are `app`, `dashboard`, `embedded`, and `lens`.

#### Example


```apex
Wave.TemplateSearchOptions tsOptions = new Wave.TemplatesSearchOptions();
tsOptions.type = 'app';
```

