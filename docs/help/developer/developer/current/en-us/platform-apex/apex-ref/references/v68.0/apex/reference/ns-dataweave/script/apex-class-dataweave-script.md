---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a53d632e18e5aef6bbb0d50164fd9e47a92c9254b3cc32563e3cc50c2708874
title: Script Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-dataweave/script/apex-class-dataweave-script.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-dataweave-script.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4798b2dd1e4f9d26e1930d61be7bb9f0eed505b5dd21620c0fdfe3b268fd1796
products:
  - Salesforce Platform
---

# Script Class

Contains the `createScript()` method to load DataWeave scripts and the `execute()` method to obtain script output in a `DataWeave.Result` object.

## Namespace

[DataWeave](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-dataweave.md)

This example runs a DataWeave script from Apex and retrieves the resulting script output. First deploy the script to the org as `ContactsToJson.dwl`.


```nolang
%dw 2.0
input records application/java
output application/json
---
{
  users: records map(record) -> {
    firstName: record.FirstName,
    lastName: record.LastName
  }

```

Then, execute the script from Apex.


```apex
List<Contact> data = [SELECT FirstName, LastName FROM Contact WHERE LastName != null WITH USER_MODE LIMIT 5];
Map<String, Object> args = new Map<String, Object>{ 'records' => data };
DataWeave.Script script = DataWeave.Script.createScript('ContactsToJson');

DataWeave.Result result = script.execute(args);
string jsonOutput = result.getValueAsString();
```

-   **[Script Methods](#script-methods)**  


## Script Methods

The following are methods for `Script`.

-   **[createScript(scriptName)](#createscriptscriptname)**  


    Loads a DataWeave 2.0 script from the `.dwl` metadata file that is deployed in an org. The script can then be run using the `Script.execute` method.

-   **[createScript(namespace, scriptName)](#createscriptnamespace-scriptname)**  


    Loads a DataWeave 2.0 script from a specified namespace. The script can then be run using the `Script.execute` method.

-   **[execute(parameters)](#executeparameters)**  


    Executes the DataWeave script that is loaded using the `createScript()` method and returns the script output.

-   **[toString()](#tostring)**  


    Returns the name of the script.


### `createScript(scriptName)`

Loads a DataWeave 2.0 script from the `.dwl` metadata file that is deployed in an org. The script can then be run using the `Script.execute` method.

#### Signature

`public static createScript(String scriptName)`



#### Parameters

-   **_scriptName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The name of the deployed metadata `.dwl` script (not including the file extension).


#### Return Value

Type: [DataWeave.Script](#script-class)

DataWeave script that is used as a parameter in the `Script.execute()` method.

### `createScript(namespace, scriptName)`

Loads a DataWeave 2.0 script from a specified namespace. The script can then be run using the `Script.execute` method.

#### Signature

`public static dataweave.Script createScript(String namespace, String scriptName)`



#### Parameters

-   **_namespace_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The namespace name for the deployed script. If the namespace name is null, the caller namespace is used. If the namespace name is empty, the org namespace is used.

-   **_scriptName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The name of the deployed metadata `.dwl` script (not including the file extension).


#### Return Value

Type: [DataWeave.Script](#script-class)

DataWeave script that is used as a parameter in the `Script.execute()` method.

### `execute(parameters)`

Executes the DataWeave script that is loaded using the `createScript()` method and returns the script output.

#### Signature

`public execute(Map<String,Object> parameters)`



#### Parameters

-   **_parameters_**:

    Type: Map\<String,Object\> Input to the DataWeave script. The keys correspond to the input directive names defined in the DataWeave header. See [Input Directive](https://docs.mulesoft.com/dataweave/1.2/dataweave-language-introduction#input-directive) and [DataWeave Header](https://docs.mulesoft.com/dataweave/1.2/dataweave-language-introduction#dataweave-header).


#### Return Value

Type: [DataWeave.Result](https://developer.salesforce.com/docs/platform/apex-ref/references/result/apex-class-dataweave-result.md#result-class)

The `DataWeave.Result` object contains the script output.

### `toString()`

Returns the name of the script.

#### Signature

`public String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

