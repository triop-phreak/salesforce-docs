---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 720fc3a01969221a457e493c0c54f705c607a7867792bd70533cfff91c83202b
title: AssessmentResponses Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/apex-reference/ns-publicsectrsltn/assessmentresponses/apex-class-publicsectrsltn-assessmentresponses.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/apex-class-publicsectrsltn-assessmentresponses.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d285dbca8db2bb903668d021f3b208b9202c67a2ba7d241c69aa28e12e6288c3
products:
  - Public Sector
---

# AssessmentResponses Class

Use this class to store dynamic assessment responses Public Sector Solutions in the Assessment and AssessmentQuestionResponse standard objects.

## Namespace

[PublicSectrSltn](https://developer.salesforce.com/docs/industries/public-sector-dev/apex-namespace-publicsectrsltn.md)

## Usage

To save assessment responses from the runtime Omniscript on the Omni Assessment Task page to the `AssessmentResponses` class, implement the `VlocityOpenInterface` interface.

Specify the implemented Apex class name in the Remote Actions section of the OmniScript page. A Remote Action calls the specified Apex class and its method to save the assessment form in the Assessment and AssessmentQuestionResponse Salesforce objects.

This screenshot shows the Apex class name and its method as specified in the Omniscript Remote Action Properties section:

![A representation of Remote Actions in OmniScript in your Salesforce org.](https://developer.salesforce.com/media/objects/remote_actions_omniscript.png)

## Special Access Rules

Public Sector and Dynamic Assessment permission sets are required to use this Apex class.

## Example



```apex

global class OmniSave implements <Vlocity_Namespace>.VlocityOpenInterface {
   public Boolean invokeMethod(String methodName, Map<String,Object> input, Map<String,Object> output, Map<String,Object> options){
      PublicSectrSltn.AssessmentResponses.storeResponses(input,output,options);
      return true;
   }
}
```

For more information on the `VlocityOpenInterface` interface, see [OmniStudio Foundation Guide](https://developer.salesforce.com/files/credential-resources/OmniStudio-Documentation.pdf).

- **[AssessmentResponses Methods](#assessmentresponses-methods)**

## AssessmentResponses Methods

The following is a method for `AssessmentResponses`.

- **[storeResponses(input, output, options)](#storeresponsesinput-output-options)**

  Stores the assessment responses.

### `storeResponses(input, output, options)`

Stores the assessment responses.

#### Signature

`public static void storeResponses(Map<String,Object> input, Map<String,Object> output, Map<String,Object> options)`


#### Parameters

- **_input_**:

  Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm),Object\>

  Contains the context ID, assessment response in JSON format, and extra payload details from configurations from Vlocity OmniScript.

- **_output_**:

  Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm),Object\>

  Reserved for future use.

- **_options_**:

  Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm),Object\>

  Contains the assessment name and assessment status that are configured in OmniScript.

#### Return Value

Type: Void
