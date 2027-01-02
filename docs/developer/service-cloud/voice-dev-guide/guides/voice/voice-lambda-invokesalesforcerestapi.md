---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e85562215ed89cf6343b406313bbe4c397dfa13bc3e84c059ec28579ea206f2
title: InvokeSalesforceRestApiFunction Lambda Function
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-lambda-invokesalesforcerestapi.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-invokesalesforcerestapi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1b5081090f5f474d79a419e996ece1df4f3ca82e69b8041f797881cfee449db
products:
  - Service Cloud Voice
---

# InvokeSalesforceRestApiFunction Lambda Function

This Lambda function calls the Salesforce REST API. You can place this Lambda function within a contact flow to create, update, or query Salesforce records.

## Configuration

This function is available to Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect customers who are using an Amazon Connect instance that’s provided by Salesforce. This function uses OAuth, which requires an external client app or associated connected app in your org. This app is automatically set up for you when you enable Voice.


Starting in the Summer '26 release, connected apps can no longer be created. New contact centers use external client apps (ECA) for single sign-on (SSO). Contact centers created before the Summer '26 release will continue to use their connected apps for SSO.

**important:** Before using this function, you must have OAuth authentication set up. To set up or modify authentication, see [Salesforce Voice Authentication When Using InvokeSalesforceRestApiFunction](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-auth.md).

This Lambda function uses the environment variable `SALESFORCE_REST_API_ENDPOINT_BASE` to point to the Salesforce org API endpoint. (For example, `https://MY_DOMAIN.my.salesforce.com/services/data/v50.0`.) This variable is automatically created when you set up Salesforce Voice. However, if you get a response of `{ success: false }`, verify that this Lambda environment variable is correct.

## Sample Contact Flows That Use This Function

Sample_SCV_REST_Check_For_Open_Cases, Sample_SCV_REST_Link_Call_To_Case. To download these flows, visit our [Sample Contact Flows](https://github.com/service-cloud-voice/examples-from-doc/tree/main/ContactFlows) folder in GitHub.

## Limitations

This Lambda function is subject to [Salesforce API request limits and allocations](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_api.htm).

## Usage

Use this function to create a record, update an existing record, or query for a record. To learn more about programmatically managing Salesforce records, refer to the [Object Reference for Salesforce and Lightning Platform](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm) and the [Salesforce REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/intro_what_is_rest_api.htm).

This Lambda takes a “methodName” attribute as an argument. This attribute indicates the specific action that the Lambda must perform.

| Action                               | methodName Value | Other Required Attributes                                                                                                                                                                                                                                                                                                                                                   |
| ------------------------------------ | ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Create a Salesforce record           | `createRecord`   | <ul><li>`objectApiName` containing the name of the Salesforce object.</li><li>A list of fields as required to create the record. Each key name is the field name.</li></ul>                                                                                                                                                                                                 |
| Update an existing Salesforce record | `updateRecord`   | <ul><li>`objectApiName` containing the name of the Salesforce object.</li><li>`recordId` containing the ID of the record.</li><li>The list of fields that you want to update. Each key name is the field name.</li></ul>                                                                                                                                                    |
| Query for a Salesforce record        | `queryRecord`    | `soql` containing the desired SOQL query. For example, see [Query for a Salesforce record](#query-for-a-salesforce-record). You must store the correct information into a contact attribute first. For details about the \$ variable, see the [Amazon documentation on contact attributes](https://docs.aws.amazon.com/connect/latest/adminguide/connect-attrib-list.html). |


| methodName     | Output Attribute Name                            | Description                                                                                                                                      |
| -------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `createRecord` | `recordId`                                       | ID of the newly created record.                                                                                                                  |
| `updateRecord` | None                                             | N/A                                                                                                                                              |
| `queryRecord`  | Names match the names of the fields you queried. | A list of the selected fields. Each attribute contains a different field. Regardless of your query, only the first resulting record is returned. |

**tip:** To check that the function returned information successfully, add a condition to a **Check contact attributes** block to check an output attribute based on some detail you expect to see in the result. For instance, let’s say you’re creating a contact record. A contact ID always contains “003” in the ID value, so you can use that information to check the success or failure of the call. The first step is to store the return attribute in a user-defined attribute by using a **Set contact attributes** block:

![Set external attribute](https://developer.salesforce.com/media/voice-dev-guide/voice_set_external_attribute.png '{"class": "image-sm"}')

And then you can use a **Check contact attributes** block to access this user-defined attribute:

![Conditions to check](https://developer.salesforce.com/media/voice-dev-guide/voice_check_return_condition.png '{"class": "image-sm"}')

Build your contact flow logic based on this result.

![Check contact attributes](https://developer.salesforce.com/media/voice-dev-guide/voice_check_return_output.png '{"class": "image-sm"}')

## Query for a Salesforce Record

```soql
SELECT Id FROM Contact
WHERE Phone = '$.Attributes.MY_CONTACT_ATTRIBUTE'
```

## See Also

- [Salesforce Voice Authentication When Using InvokeSalesforceRestApiFunction](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-auth.md)
