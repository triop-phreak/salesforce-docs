---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a33939ad20c047fcb6cce5f3358ff6b1cff17a6682276a4d894ebbcd25f0d665
title: Label Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/label/apex-class-system-label.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-label.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 285036e079ad4d30ac79592fe3869a8121cd3cb482d5665bd74263a5e899f756
products:
  - Salesforce Platform
---

# Label Class

Provides methods to retrieve a custom label or to check if translation exists for a label in a specific language and namespace. Label names are dynamically resolved at run time, overriding the user’s current language if a translation exists for the requested language. You can’t access labels that are protected in a different namespace.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

Custom labels enable developers to create multilingual applications by automatically presenting information (for example, help text or error messages) in a user’s native language. Custom labels have a limit of 1000 characters and can be accessed from Apex classes, Visualforce pages, Lightning pages, or Lightning components. For more information on custom labels, see [Custom Labels](https://help.salesforce.com/s/articleView?id=platform.cl_about.htm&type=5) in *Salesforce Help*.The label values can be translated into any language Salesforce supports. For supported languages, see [Supported Languages](https://help.salesforce.com/s/articleView?id=xcloud.faq_getstart_what_languages_does.htm&type=5) in *Salesforce Help*.

-   To define custom labels, from Setup, in the Quick Find box, enter `Custom Labels`, and then select **Custom Labels**.
-   To assign translated values, turn on Translation Workbench and add translation mappings.
-   To retrieve the label for a default language setting or for a language and namespace, use `System.Label.get(namespace, label, language)`.
-   To check if translation exists for a label and language in a namespace, use `Label.translationExists(namespace, label, language)`.

In Apex code, you can refer to or instantiate a Label like this, where *myLabelName* is a placeholder value:


```apex
System.Label.myLabelName
```

For information on passing in labels into Aura components, see [Getting Labels in Apex](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/labels_apex.htm) in the *Lightning Aura Components Developer Guide*.

## Examples

This example returns `True` if an English label called _MyLabel_ exists in the _MyNamespace_ namespace.


```apex
boolean exists = Label.translationExists('MyNamespace', 'MyLabel', 'en')
```

This example retrieves the custom label translation text for MyLabel in French.


```apex
String value = Label.get('MyNamespace', 'MyLabel', 'fr')
```

-   **[Label Methods](#label-methods)**  


## Label Methods

The following are methods for `Label`.

-   **[get(namespace, label)](#getnamespace-label)**  


    Retrieve a custom label for the specified namespace and a default language setting.

-   **[get(namespace, label, language)](#getnamespace-label-language)**  


    Retrieve a custom label for the specified namespace and language.

-   **[translationExists(namespace, label, language)](#translationexistsnamespace-label-language)**  


    Check if translation exists for a label and language in a namespace.


### `get(namespace, label)`

Retrieve a custom label for the specified namespace and a default language setting.

#### Signature

`public static String get(String namespace, String label)`



#### Parameters

-   **_namespace_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) If the namespace name is null, it defaults to the package namespace. If the namespace name is an empty string, it implies the org namespace.
-   **_label_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The label name cannot be null or an empty string.

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### `get(namespace, label, language)`

Retrieve a custom label for the specified namespace and language.

#### Signature

`public static String get(String namespace, String label, String language)`



#### Parameters

-   **_namespace_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) If the namespace name is null, it defaults to the package namespace. If the namespace name is an empty string, it implies the org namespace.
-   **_label_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The label name cannot be null or an empty string.
-   **_language_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) This parameter must be a valid language ISO code. See the Platform-Only Languages section in [Supported Languages](https://help.salesforce.com/s/articleView?id=xcloud.faq_getstart_what_languages_does.htm&type=5) in Salesforce Help.

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### `translationExists(namespace, label, language)`

Check if translation exists for a label and language in a namespace.

#### Signature

`public static Boolean translationExists(string namespace, string label, string language)`



#### Parameters

-   **_namespace_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) If the namespace name is null, it defaults to the package namespace. If the namespace name is an empty string, it implies the org namespace.
-   **_label_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The label name cannot be null or an empty string.
-   **_language_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) This parameter must be a valid language ISO code. See the Platform-Only Languages section in [Supported Languages](https://help.salesforce.com/s/articleView?id=xcloud.faq_getstart_what_languages_does.htm&type=5) in Salesforce Help.

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

