---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e969c0b6368278d736908455e6d284b37dac9b4105edcb1705ca9c93c211662
title: EinsteinLLM Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-einsteinllm-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-einsteinllm-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2c99d7f0d660df599dfa16795c5939d68c22a63053aa28968ce748887a4f13c
products:
  - Salesforce Platform
---

# EinsteinLLM Class

Get a list of prompt templates and generate LLM responses for prompt templates.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## EinsteinLLM Methods

These methods are for `EinsteinLLM`. All methods are static.

-   **[generate​MessagesFor​PromptTemplate​(promptTemplate​DevName, prompt​Template​GenerationsInput)](#generatemessagesforprompttemplateprompttemplatedevname-prompttemplategenerationsinput)**  


    Generates a response using the specified prompt template and input parameters.

-   **[getPromptTemplates(query, sortBy, offset, pageLimit, fields, type, relatedEntity, isActive)](#getprompttemplatesquery-sortby-offset-pagelimit-fields-type-relatedentity-isactive)**  


    Get a list of prompt templates using the specified filters.


### `generate​MessagesFor​PromptTemplate​(promptTemplate​DevName, prompt​Template​GenerationsInput)`

Generates a response using the specified prompt template and input parameters.

#### API Version

60.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.EinsteinPromptTemplateGenerationsRepresentation generateMessagesForPromptTemplate(String promptTemplateDevName, ConnectApi.EinsteinPromptTemplateGenerationsInput promptTemplateGenerationsInput)`



#### Parameters

- _promptTemplateDevName_

    - : Type: String

      Developer name or ID of a prompt template record.

- _promptTemplateGenerationsInput_

    - : Type: [`ConnectApi.EinsteinPromptTemplateGenerationsInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-einstein-prompt-template-generations.md)

      Input for generating a response using the specified prompt template.

#### Return Value

Type: [`ConnectApi.EinsteinPromptTemplateGenerationsRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-einstein-prompt-template-generations.md)

#### Example

In this example, call `generateMessagesForPromptTemplate(promptTemplateDevName, promptTemplateGenerationsInput)` to resolve a Sales Email prompt template. For more examples, see [Resolve a Prompt Template](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-resolve-prompt-template.html).


```nolang
// Create input
ConnectApi.EinsteinPromptTemplateGenerationsInput promptGenerationsInput = new ConnectApi.EinsteinPromptTemplateGenerationsInput();
promptGenerationsInput.isPreview = false;

// Build input map
Map<String,ConnectApi.WrappedValue> valueMap = new Map<String,ConnectApi.WrappedValue>();

Map<String, String> recipientEntityRecordIdMap = new Map<String, String>();
recipientEntityRecordIdMap.put('id', '00Qxx000002ToPvEAK');

Map<String, String> senderEntityRecordIdMap = new Map<String, String>();
senderEntityRecordIdMap.put('id', '005xx000001XiWLAA0');

ConnectApi.WrappedValue recipientEntityWrappedValue = new ConnectApi.WrappedValue();
recipientEntityWrappedValue.value = recipientEntityRecordIdMap;

ConnectApi.WrappedValue senderEntityWrappedValue = new ConnectApi.WrappedValue();
senderEntityWrappedValue.value = senderEntityRecordIdMap;

valueMap.put('Input:Account', recipientEntityWrappedValue);
valueMap.put('Input:Recipient', recipientEntityWrappedValue);
valueMap.put('Input:Sender', senderEntityWrappedValue);

promptGenerationsInput.inputParams = valueMap;

// Set additional configuration values
promptGenerationsInput.additionalConfig = new ConnectApi.EinsteinLlmAdditionalConfigInput();
promptGenerationsInput.additionalConfig.applicationName = 'PromptTemplateGenerationsInvocable';

// Call the service
ConnectApi.EinsteinPromptTemplateGenerationsRepresentation generationsOutput = 
ConnectApi.EinsteinLLM.generateMessagesForPromptTemplate('0hfxx0000000KTNAA2', promptGenerationsInput);

// Consume response
System.debug('Prompt Testing: ' + generationsOutput.prompt);
```

### `getPromptTemplates(query, sortBy, offset, pageLimit, fields, type, relatedEntity, isActive)`

Get a list of prompt templates using the specified filters.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.EinsteinPromptRecordCollectionOutputRepresentation getPromptTemplates(String query, String sortBy, Integer offset, Integer pageLimit, List<String> fields, String type, String relatedEntity, Boolean isActive)`



#### Parameters

- _query_

    - : Type: String

      User-entered search string. If `null`, all prompt template records are returned.

- _sortBy_

    - : Type: String

      Field to sort the returned prompt template records by, such as `createdDate`. If `null`, records are returned in the order they’re retrieved.

- _offset_

    - : Type: Integer

      Used for pagination. Number of rows to skip between returned prompt template records. The default value is `0`.

- _pageLimit_

    - : Type: Integer

      Used for pagination. Maximum number of prompt template records returned per page. The default value is `50`.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of prompt template record fields to return, such as `createdDate`. If `null`, all fields are returned.

- _type_

    - : Type: String

      Prompt template type to filter records by, such as `einstein_gpt__salesEmail`. If `null`, records of all types are returned.

- _relatedEntity_

    - : Type: String

      Related entity to filter records by, such as `Contact`. If `null`, all records with all related entities are returned.

- _isActive_

    - : Type: Boolean

      Specifies whether to return active prompt templates only. The default is `false`.

#### Return Value

Type: [`ConnectApi.EinsteinPromptRecordCollectionOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-einstein-prompt-record-collection-output.md)

#### Usage

To get a list of prompt templates, you must have Einstein Generative AI enabled and the Execute Prompt Templates user permission.

#### Example


```nolang

ConnectApi.EinsteinPromptRecordCollectionOutputRepresentation promptTemplateList = ConnectApi.EinsteinLLM.getPromptTemplates('Summarize', 'CreatedDate', 0, 5, null, 'einstein_gpt__flex', null, true);

// Get information from the prompt templates in the list
    if (promptTemplateList != null && promptTemplateList.promptRecords != null) {
    for (ConnectApi.EinsteinPromptRecordRepresentation promptTemplate : promptTemplateList.promptRecords) {
        System.debug('Prompt Template ID: ' + promptTemplate.id);
        for (String fieldName : promptTemplate.fields.keySet()) {
            System.debug('Field Name: ' + fieldName + ', Value: ' + promptTemplate.fields.get(fieldName).value);
        }
    }
} else {
    System.debug('No prompt templates found.');
}

```

