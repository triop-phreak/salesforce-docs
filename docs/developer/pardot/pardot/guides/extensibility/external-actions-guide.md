---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2012dae408427c01e95b3b58bf7a2999fbf4b92945ab200d8f1ce53e35eb0d55
title: External Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/extensibility/external-actions-guide.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/external-actions-guide.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83c1f1dc29bdf6eabecb0da7fbbbeeeb3ba20c7d53c1f9d9814e40d22d98d4ac
products:
  - Marketing Cloud Account Engagement
---
# External Actions

After you create a marketing app extension, you can create and configure an external action to use in Engagement Studio programs. External Actions relies on Salesforce invocable actions to work. You can use any [supported standard invocable action](https://help.salesforce.com/s/articleView?id=sf.pardot_external_actions_supported.htm), install one from AppExchange, or create a custom action.
Here’s an overview of what’s required to create and use an external action.

- Create, install, or select an invocable action that meets your use case.
- Create and configure the external action.
- Activate the action.
- Use the action as a step in Engagement Studio programs.

## Considerations for External Actions

Keep these considerations in mind when using External Actions.

- Before you work with external actions, review the [considerations in Salesforce Help](https://help.salesforce.com/s/articleView?id=sf.pardot_external_actions_considerations.htm).
- Standard and custom external actions often require you to edit the schema in Marketing Setup.
- To protect your data, we recommend that you use only invocable actions that are created with Transport Layer Security (TLS).
- If you’re using a supported standard or custom invocable action, you can edit the schema for the action to specify the fields that appear in Engagement Studio.
- You can map input fields to HML merge fields so that they populate data from Account Engagement when the action executes.
- Include the `Properties`, `View`, and `Required` sections in every action schema, even if there are no values in a section.
- We recommend that you remove unnecessary fields from the View and Properties section of the action schema. Don’t remove fields from the Required section.
- Changing or editing an action can affect all the Engagement Studio programs that the action is used in.
- To trigger actions, the `IsActive` field on the action type and extension must be set to `true`. To set the `IsActive` field, select **Active in Automations** on each action type record in Setup.

## External Actions Authentication

To create external actions via Tooling API, authenticate via Salesforce OAuth. You can also create external actions in Setup.

Make sure to also set up authentication for Account Engagement in the third-party system that executes your external action. We recommend using an [authentication (auth) provider](https://help.salesforce.com/s/articleView?id=sf.sso_authentication_providers.htm) and a [named credential](https://help.salesforce.com/s/articleView?id=sf.named_credentials_about.htm).

## Create an Invocable Action

External actions require a standard or custom invocable action. Before you configure an external action, create the invocable action for your use case. Invocable actions can be created through any of these methods:

- [APEX InvocableMethod Annotation](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_InvocableMethod.htm)
- [Salesforce Flow Builder](https://help.salesforce.com/s/articleView?id=sf.flow.htm)
- [External Services](https://help.salesforce.com/s/articleView?id=sf.external_services.htm)

You can also use any of the [supported standard invocable actions](https://help.salesforce.com/s/articleView?id=sf.pardot_external_actions_supported.htm) or install an action from a managed package.

If you’re creating a custom invocable action, here are a few recommendations.

- Build retry logic into your invocable action. External Actions don’t automatically retry when there’s a response delay from a third-party service. To allow time for retries, target a response time of 2 seconds.
- For APEX invocable actions, use [custom exceptions](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_exception_custom.htm) to provide error messages and avoid actions silently failing. You can also use a custom object to record the errors for an action.

## Grant Access to the B2BMA Integration User

To use APEX invocable actions, including actions in Flow Builder, edit the APEX class to grant access to the B2BMA integration user. If your invocable action doesn’t use APEX, skip this section.

1. From Setup, in the Quick Find box, enter APEX, and then select APEX Classes.
2. Find your APEX class, and then click Security.
3. Select B2BMA Integration User and then use the arrows to add the user to the Enabled Profiles column.
4. Save your changes.

**note:** If your invocable action was created via Flow Builder, you must also edit the permission set for the B2BMA Integration to give them access to flow.

## Create an External Action in Marketing Setup

We recommend that you create and edit external actions from Marketing Setup. Work with your Salesforce admin to create the action. Then, come back here to learn how to edit the action’s schema for use in Engagement Studio. See [Add an External Action to a Marketing App Extension](https://help.salesforce.com/s/articleView?id=sf.pardot_external_action_add_action.htm).

## Customize an External Action Schema in Marketing Setup

When you create an external action in Marketing Setup and select an invocable action, the schema field is automatically populated. The schema is written in JSON and controls what appears when someone adds the action as a step in Engagement Studio. It also controls what happens when the action executes.

**note:** Action types also include a Parameters field for the invocable action. To ensure the action functions properly, don’t edit this field.

### About Action Schemas

Schemas have three main sections:

- **Properties**: Fields in this section define how the action behaves. All the fields that you include in the other sections must also be present in this section.
- **View**: Fields in this section are editable in the Engagement Studio step.
- **Required**: Fields in this section are mandatory for the invocable action to work. You can’t remove any fields that appear in this section by default.

All three sections must be present for the action to function properly, regardless of whether there are field values in each one.

### Step 1: Open the Action Type for Editing

From Marketing Setup, open a marketing app extension, and then edit an action type. We recommend expanding the Invocable Action Schema field for easier editing.

**note:** If the invocable action you’re using was installed from a managed package, the schema can’t be edited.

### Step 2: Set Default Values for Fields

You can specify default values for fields in the Properties section. If a field is also in the View section, the value you specify is editable when the action is added in Engagement Studio. If the field appears only in the Properties section, it’s a static default that appears when the action executes.

Supported data types include number and string.

- To create a boolean field, use the `number` data type and set the maximum value to `1`. The system casts this configuration to a boolean field when it executes the action.
- If your invocable action uses an integer, change the data type in the external action schema to `number`. The system casts this configuration to an integer when it executes the action.

In this example, we set a default value for the Source field to show as Account Engagement.

```json
"properties": {
  "firstName": {
    "type": "string",
    "title": "Source",
    "value": "Account Engagement"
  }
}
```

To make a field editable in Engagement Studio, include the field in the View section.

### Step 3: Populate Fields with Account Engagement Data

Use HML merge fields to populate fields in the action. Map fields that appear in the schema to HML merge fields that fit your needs.

In this example, we use the HML field `{{Recipient.FirstName}}` and map it to the `firstname` field in the schema. When the action executes to register a prospect for our webinar, it passes the prospect’s first name from Account Engagement to the webinar provider.

```json
"properties": {
  "firstName": {
    "type": "string",
    "title": "First Name",
    "value": "{{Recipient.FirstName}}"
  }
}
```

For more information about HML merge fields and Account Engagement data, see [Handlebars Merge Fields in Account Engagement](https://help.salesforce.com/s/articleView?id=sf.pardot_handlebars_merge_fields.htm).

### Step 4: Add or Remove Fields from the View Section

Fields in the View section are displayed to marketing users when they add the action in Engagement Studio. To define which fields are editable in Engagement Studio, add or remove fields from this section.

In this example, we want our marketing users to enter the business unit ID and the campaign ID when they add our action to an Engagement Studio program.

```json
"view": {
  "components": [
    {
      "definition": "lightning/control",
      "scope": "#/properties/businessUnitId"
    },
    {
      "definition": "lightning/control",
      "scope": "#/properties/campaignId"
    }
  ]
}
```

### Step 5: Add Fields to the Required Section

To make optional fields mandatory for your external action, add them to the Required section. To make fields visible to marketers, you must also add them to the View section. For example, if you want marketers to provide the `campaignID` when they add the action in Engagement Studio, include that field in both the `Required` and `View` sections.

**important:** You can add fields to the Required section, but don’t remove any fields that are already present. Those fields are necessary for the invocable action to work.

### Step 6: Remove Unnecessary Fields

To reduce clutter and make your action easier to use, remove any fields you don’t need from the Properties and View sections. To ensure the invocable action executes properly, don’t remove fields from the Required section.

### Step 7: Activate the Action

After your action is configured the way you want it, select Active in Automations on the record and save your changes.

![Screenshot of the checkbox to activate the record.](https://developer.salesforce.com/media/pardot_external_action_activate.png)

When an action is activated, it’s available to use when you add an action step in Engagement Studio with the inputs you specified in Step 4.

![Screenshot of an action in Engagement Studio.](https://developer.salesforce.com/media/pardot_es_external_action.png)

## Use Tooling API to Configure an Action

In general, we recommend creating and editing external actions from Marketing Setup. However, you can create actions using [Tooling API](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_marketingappextaction.htm).

To add an action type to your marketing app extension, send a POST request to the `MarketingAppExtAction` endpoint.

```
POST /services/data/v55.0/tooling/sobjects/MarketingAppExtAction HTTP/1.1
Host: YOUR_DOMAIN
Authorization: Bearer YOUR_ACCESS_TOKEN
Content-Type: application/json
Content-Length: 1183

{
  "ActionName": "Register for Spring Webinar",
  "ActionParams": "{\n  \"isStandard\": false,\n  \"type\": \"apex\"\n}",
  "ActionSchema": "{\n  \"properties\": {\n    \"email\": {\n      \"type\": \"string\",\n      \"title\": \"email\",\n      \"value\": \"{{Recipient.Email}}\"\n    },\n    \"firstName\": {\n      \"type\": \"string\",\n      \"title\": \"firstName\",\n      \"value\": \"{{Recipient.FirstName}}\"\n    },\n    \"lastName\": {\n      \"type\": \"string\",\n      \"title\": \"lastName\",\n      \"value\": \"{{Recipient.LastName}}\"\n    },\n    \"webinarId\": {\n      \"type\": \"string\",\n      \"title\": \"webinarId\",\n      \"value\": \"<Enter Webinar ID>\"\n    }\n  },\n  \"view\": {\n    \"components\": [\n      {\n        \"definition\": \"lightning/control\",\n        \"scope\": \"#/properties/webinarId\"\n      }\n    ]\n  },\n  \"required\": [\n    \"email\",\n    \"firstName\",\n    \"lastName\",\n    \"webinarId\"\n  ]\n}",
  "ActionSelector": "MktgExtAction__VidYardApiRequest",
  "ApiName": "VidYard_Add_to_Webinar",
  "Description": "Registers the prospect for the given Webinar ID.",
  "IsActive": true,
  "MarketingAppExtensionId": "0mF8X0000008OIyUAM"
}
```

To configure the action, define the invocable action and schema fields. Use the `ActionSelector` field to identify your invocable action, then provide the fields and values for the action schema.

- Include all the fields required for your action to execute in the Required section. Add any additional fields that you want marketers to provide values for when they add the step in Engagement Studio.
- Define default values for fields in the Properties section. Use HML merge fields to automatically populate fields with Account Engagement data.
- Add fields to the View section that you want to be editable in Engagement Studio.

To activate your action for use in Engagement Studio, set the `IsActive` field to `true`. The associated Marketing App Extension must also be active for automations.

For more information about editing action schemas, see the [Customize an External Action section](#customize-an-external-action-schema-in-marketing-setup) of this guide.

A successful request returns a `201 Created` response that contains information about the request.

```
{
  "id": "2Yo8X000000000pSAA",
  "success": true,
  "errors": [],
  "warnings": [],
  "infos": []
}
```

## See Also

- _Trailhead_: [Extensibility Features for Account Engagement](https://trailhead.salesforce.com/content/learn/modules/pardot-external-activities-quick-look)
