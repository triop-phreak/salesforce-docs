---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 3468e7f4951f63931414bdbe163133606e5ce31c16c01a6f64b77071d8907140
title: Templates Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_Wave_Templates.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Wave_Templates.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 274572ee0e3d3b6748328a74398738038c4b5669a10a488d4113636edbf6f813
description: The Templates class provides methods for retrieving CRM Analytics template collections, individual templates, and template configurations.Gets a CRM Analytics template by the specified ID or API name. The returned template is a map of the template JSON attributes as name/value pairs.Gets the CRM Analytics template configuration by the specified ID or API name. The returned template configuration is a map of the JSON attributes as name/value pairs.Get a filtered collection of CRM Analytics templates using search options.Gets all CRM Analytics templates.
---
# Templates Class

The Templates class provides methods for retrieving CRM Analytics template collections, individual templates, and template configurations.

## Namespace

[Wave](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_wave.htm "The classes in the Wave namespace are part of the CRM Analytics Analytics SDK, designed to facilitate querying CRM Analytics data from Apex code.")

## Usage

Use Templates and its associated class Wave.TemplatesSearchOptions to get CRM Analytics template information.

## Examples

This code sample declares a method that returns a list of the template names.

@AuraEnabled(cacheable=true)
public static void List<String\> getTemplateNames() {
  Map<String, Object\> o = Wave.Templates.getTemplates(new Wave.TemplatesSearchOptions());
  List<Object\> templates = (List<Object\>) o.get('templates');
  List<String\> names = new List<String\>();
  for (Object templateObj : templates) {
    names.add((String) ((Map<String, Object\>) templateObj.get('name'));
  }
  return names;
}

Adding the @AuraEnabled annotation allows Lightning Web Components to access Templates methods directly.

For example, in the lwc.js file:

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

- **[Templates Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Wave_Templates.htm#apex_Wave_Templates_methods)**

## Templates Methods

The following are methods for Templates.

- **[getTemplate(templateIdOrApiName)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Wave_Templates.htm#apex_Wave_Templates_getTemplate_2)**  
    Gets a CRM Analytics template by the specified ID or API name. The returned template is a map of the template JSON attributes as name/value pairs.
- **[getTemplateConfig(templateIdOrApiName)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Wave_Templates.htm#apex_Wave_Templates_getTemplateConfig_2)**  
    Gets the CRM Analytics template configuration by the specified ID or API name. The returned template configuration is a map of the JSON attributes as name/value pairs.
- **[getTemplates(options)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Wave_Templates.htm#apex_Wave_Templates_getTemplates)**  
    Get a filtered collection of CRM Analytics templates using search options.
- **[getTemplates()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Wave_Templates.htm#apex_Wave_Templates_getTemplates_2)**  
    Gets all CRM Analytics templates.

### getTemplate(templateIdOrApiName)

Gets a CRM Analytics template by the specified ID or API name. The returned template is a map of the template JSON attributes as name/value pairs.

#### Signature

public static Map<String,Object\> getTemplate(String templateIdOrApiName)

#### Parameters

- **templateIdOrApiName**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")
    
    The template ID or API name of the template to retrieve.

#### Return Value

Type: [Map](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexcode.meta/apexcode/langCon_apex_collections_maps.htm)<String,Object>

A map of the template JSON attribute name/value pairs, where the name is a string with an object value. For attributes details, see [TemplateRepresentation](https://developer.salesforce.com/docs/atlas.en-us.264.0.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_templates_id.htm).

#### Example

String templateName = (String) Wave.Templates.getTemplate(templateId).get('name');

Here, _templateId_ is a placeholder value.

### getTemplateConfig(templateIdOrApiName)

Gets the CRM Analytics template configuration by the specified ID or API name. The returned template configuration is a map of the JSON attributes as name/value pairs.

#### Signature

public static Map<String,Object\> getTemplateConfig(String templateIdOrApiName)

#### Parameters

- **templateIdOrApiName**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")
    
    The template ID or developer name to retrieve the template configuration for.

#### Return Value

Type: [Map](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexcode.meta/apexcode/apex_dev_guide.htm)<String,Object>

A map of template configuration JSON attribute names and the object values. For attribute details, see [TemplateConfigurationRepresentation](https://developer.salesforce.com/docs/atlas.en-us.264.0.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_templates_configuration.htm).

#### Example

Map<String, Object\> templateVariables = (Map<String, Object\>) Wave.Templates.getTemplateConfig(templateId).get('variables');

Here, _templateId_ is a placeholder value.

### getTemplates(options)

Get a filtered collection of CRM Analytics templates using search options.

#### Signature

public static Map<String,Object\> getTemplates(Wave.TemplatesSearchOptions options)

#### Parameters

- **options**:
    
    Type: [Wave.TemplatesSearchOptions](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Wave_TemplatesSearchOptions.htm#apex_class_Wave_TemplatesSearchOptions "The TemplatesSearchOptions class provides optional properties to filter the template collection.")
    
    The search options to use for filtering the template collection.

#### Return Value

Type: [Map](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexcode.meta/apexcode/apex_dev_guide.htm)<String,Object>

A map of template names and the template object values. For template collection details, see [TemplateCollectionRepresentation](https://developer.salesforce.com/docs/atlas.en-us.264.0.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_templates.htm).

#### Example

Map<String,Object\> templatesMap = Wave.Templates.getTemplates(new Wave.TemplatesSearchOptions());

### getTemplates()

Gets all CRM Analytics templates.

#### Signature

public static Map<String,Object\> getTemplates()

#### Return Value

Type: [Map](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexcode.meta/apexcode/apex_dev_guide.htm)<String,Object>

A map of template names and the template object values. For template collection details, see [TemplateCollectionRepresentation](https://developer.salesforce.com/docs/atlas.en-us.264.0.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_templates.htm).

#### Example

Map<String,Object\> templatesMap = Wave.Templates.getTemplates();