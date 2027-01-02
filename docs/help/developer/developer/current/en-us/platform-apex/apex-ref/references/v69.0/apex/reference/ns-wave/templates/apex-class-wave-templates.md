---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 233965b08fe4a75ed802828fb39a96757461a9a7a968fb29a923bf87ea216726
title: Templates Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-wave/templates/apex-class-wave-templates.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-wave-templates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 646a34c99d8dfdfb889daf72ab5ca7d27f2b771e7208fc1a45bf57fbea5cdb8b
products:
  - Salesforce Platform
---

# Templates Class

The Templates class provides methods for retrieving CRM Analytics template collections, individual templates, and template configurations.

## Namespace

[Wave](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-wave.md)

## Usage

Use Templates and its associated class `Wave.TemplatesSearchOptions` to get CRM Analytics template information.

## Examples

This code sample declares a method that returns a list of the template names.


```apex
@AuraEnabled(cacheable=true)
public static void List<String> getTemplateNames() {
  Map<String, Object> o = Wave.Templates.getTemplates(new Wave.TemplatesSearchOptions());
  List<Object> templates = (List<Object>) o.get('templates');
  List<String> names = new List<String>();
  for (Object templateObj : templates) {
    names.add((String) ((Map<String, Object>) templateObj.get('name'));
  }
  return names;
}
```

Adding the `@AuraEnabled` annotation allows Lightning Web Components to access Templates methods directly.

For example, in the lwc.js file:


```javascript
import getTemplates from '@salesforce/apex/Wave.Templates.getTemplates';
export default class Templates extends LightningElement {
  @wire(getTemplates, {
    // specifying 'options' is optional
    options: {
      // values in TemplatesSearchOptions go here; all optional
      type: 'app'
    }
  })
  onTemplates({ data, error }) {
    if (data) {
      console.log('template names=' + data.templates.map(l => l.name).join(', '));
    }
  }
}
```

-   **[Templates Methods](#templates-methods)**  


## Templates Methods

The following are methods for `Templates`.

-   **[getTemplate(templateIdOrApiName)](#gettemplatetemplateidorapiname)**  


    Gets a CRM Analytics template by the specified ID or API name. The returned template is a map of the template JSON attributes as name/value pairs.

-   **[getTemplateConfig(templateIdOrApiName)](#gettemplateconfigtemplateidorapiname)**  


    Gets the CRM Analytics template configuration by the specified ID or API name. The returned template configuration is a map of the JSON attributes as name/value pairs.

-   **[getTemplates(options)](#gettemplatesoptions)**  


    Get a filtered collection of CRM Analytics templates using search options.

-   **[getTemplates()](#gettemplates)**  


    Gets all CRM Analytics templates.


### `getTemplate(templateIdOrApiName)`

Gets a CRM Analytics template by the specified ID or API name. The returned template is a map of the template JSON attributes as name/value pairs.

#### Signature

`public static Map<String,Object> getTemplate(String templateIdOrApiName)`



#### Parameters

-   **_templateIdOrApiName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The template ID or API name of the template to retrieve.


#### Return Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-collections-maps.html)\<String,Object>

A map of the template JSON attribute name/value pairs, where the name is a string with an object value. For attributes details, see [TemplateRepresentation](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_templates_id.htm).

#### Example


```apex
String templateName = (String) Wave.Templates.getTemplate(templateId).get('name');
```

Here, *templateId* is a placeholder value.

### `getTemplateConfig(templateIdOrApiName)`

Gets the CRM Analytics template configuration by the specified ID or API name. The returned template configuration is a map of the JSON attributes as name/value pairs.

#### Signature

`public static Map<String,Object> getTemplateConfig(String templateIdOrApiName)`



#### Parameters

-   **_templateIdOrApiName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The template ID or developer name to retrieve the template configuration for.


#### Return Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-collections-maps.html)\<String,Object>

A map of template configuration JSON attribute names and the object values. For attribute details, see [TemplateConfigurationRepresentation](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_templates_configuration.htm).

#### Example


```apex
Map<String, Object> templateVariables = (Map<String, Object>) Wave.Templates.getTemplateConfig(templateId).get('variables');
```

Here, *templateId* is a placeholder value.

### `getTemplates(options)`

Get a filtered collection of CRM Analytics templates using search options.

#### Signature

`public static Map<String,Object> getTemplates(Wave.TemplatesSearchOptions options)`



#### Parameters

-   **_options_**:

    Type: [Wave.TemplatesSearchOptions](https://developer.salesforce.com/docs/platform/apex-ref/references/templatessearchoptions/apex-class-wave-templatessearchoptions.md#templatessearchoptions-class)

    The search options to use for filtering the template collection.


#### Return Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-collections-maps.html)\<String,Object>

A map of template names and the template object values. For template collection details, see [TemplateCollectionRepresentation](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_templates.htm).

#### Example


```apex
Map<String,Object> templatesMap = Wave.Templates.getTemplates(new Wave.TemplatesSearchOptions());
```

### `getTemplates()`

Gets all CRM Analytics templates.

#### Signature

`public static Map<String,Object> getTemplates()`



#### Return Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-collections-maps.html)\<String,Object>

A map of template names and the template object values. For template collection details, see [TemplateCollectionRepresentation](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_templates.htm).

#### Example


```apex
Map<String,Object> templatesMap = Wave.Templates.getTemplates();
```

