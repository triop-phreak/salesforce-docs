---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90392922da7ba89deca1a57c60767055ea59faf4f8b0dd8571176227a1c4aa09
title: Add Custom Messaging Components to a Third-Party Messaging Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_components_custom_surface.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_components_custom_surface.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5fd829144ad7c974eb10f096f8759d1ade2ecdbcea9b9a2778e92c590cfb2fb4
description: Customize the out-of-the-box Messaging surface so that an AI agent can render custom messaging components—such as forms—in legacy chat and third-party messaging channels, alongside the out-of-the-box response formats.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Add Custom Messaging Components to a Third-Party Messaging Channel

Customize the out-of-the-box Messaging surface so that an AI agent can render custom messaging components—such as forms—in legacy chat and third-party messaging channels, alongside the out-of-the-box response formats.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <a name="messaging_components_custom_surface__d795e447"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_components_custom_surface__d795e447" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            <strong>This article applies to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced WhatsApp, Enhanced Facebook Messenger, Enhanced SMS, Enhanced Apple
            Messages for Business, Enhanced LINE, and Bring Your Own Channel</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
            <strong>This article doesn’t apply to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat or Enhanced Web Chat channels</td>

        </tr>
      </tbody>
    </table>

Customize the out-of-the-box Messaging surface in Agentforce so that an AI agent can render custom messaging components—such as forms—alongside the out-of-the-box response formats. You define a custom `AiSurface` that replaces the file-based Messaging surface, preserve the existing out-of-the-box response formats, and add a new `AiResponseFormat` entry for each messaging component you want the agent to use.

## When to Use Custom Messaging Components

Use custom messaging components when you serve customers through legacy Salesforce chat deployments or third-party messaging channels—such as WhatsApp, Apple Messages for Business, Facebook Messenger, or LINE—and you want the agent to return rich, interactive components.

The customizable Messaging surface preserves the out-of-the-box Messaging response formats (`MessagingChoices`, `MessagingChoicesWithImages`, `MessagingRichLink`, and `MessagingTimePicker`) and lets you add new components on top of them.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note If you’re building an Enhanced Chat v2 (ECv2) experience, use Custom Lightning Types instead. If you’re building a fully external web client, use [Custom Connections](https://developer.salesforce.com/docs/ai/agentforce/guide/custom-connections.html).

## Prerequisites

- **Service Cloud messaging channel**: Configure the appropriate [Service Cloud messaging channel](https://help.salesforce.com/s/articleView?id=service.livemessage_intro.htm&release=264.0.0&type=5 "Message with customers in real time from the Service Console on mobile or desktop. Agentforce Contact Center Messaging supports WhatsApp, Facebook Messenger, Apple Messages for Business, LINE, SMS, and Partner Messaging integrations, as well as website and mobile app messaging. Partner Contact Center Messaging connects Salesforce to your preferred contact center as a service (CCaaS) provider.") for legacy chat or your third-party channel before you set up the customizable messaging connection.
- **Metadata API version**: Use version 66.0 or later for retrieval and deployment.
- **Existing agent**: An Agentforce agent that uses the file-based messaging connection (`SurfaceAction__Messaging`).
- **Messaging component**: A deployed messaging component (such as a form) whose ID or developer name you can reference in the response format.

## How It Works

The default Messaging surface is delivered as a file-based surface (`SurfaceAction__Messaging`) that ships with four out-of-the-box response formats. To add a messaging component, replace the file-based surface with a customizable `AiSurface` that references those same four response formats plus your new custom format.

After deployment, the agent uses the out-of-the-box response formats for choices, rich links, and time pickers, and selects your custom format when its description and instructions match the customer’s request.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_important.png)

Important Don’t remove or edit the four out-of-the-box response formats listed in the customizable surface definition. You can add new response formats, but don’t modify the existing ones.

## Set Up Custom Messaging Components

Organize your metadata files using this structure, and then complete the steps that follow.

```
metadataToDeploy/
├── package.xml
├── aiResponseFormats/
│   └── Messaging_Form_Messaging_Component.aiResponseFormat
├── aiSurfaces/
│   └── {CustomMessagingSurface}.aiSurface
└── genAiPlannerBundles/
    └── {YourAgentDevName}.genAiPlannerBundle
```

## Step 1: Retrieve the Agent’s GenAiPlannerBundle

Retrieve your agent’s `GenAiPlannerBundle` through the Metadata API. Use this `package.xml` for the retrieve.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>GenAiPlannerBundle</name>
    </types>
    <version>66.0</version>
</Package>
```

The retrieve returns the `GenAiPlannerBundle` for your agent.

```
metadataToDeploy/
└── genAiPlannerBundles/
    └── {YourAgentDevName}.genAiPlannerBundle
```

## Step 2: Replace the File-Based Messaging Surface

In your `GenAiPlannerBundle`, find the `plannerSurfaces` entry whose `surface` value is `SurfaceAction__Messaging`. Change `surface` to a unique developer name for your customizable Messaging surface (for example, `CustomMessagingSurface`). Leave `surfaceType` set to `Messaging`.

```
<?xml version="1.0" encoding="UTF-8"?>
<GenAiPlannerBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <!-- Other agent configuration -->

    <plannerSurfaces>
        <adaptiveResponseAllowed>true</adaptiveResponseAllowed>
        <callRecordingAllowed>false</callRecordingAllowed>
        <surface>CustomMessagingSurface</surface>
        <surfaceType>Messaging</surfaceType>
    </plannerSurfaces>
</GenAiPlannerBundle>
```

This change detaches the file-based Messaging surface and attaches your customizable Messaging surface in its place.

## Step 3: Create the Customizable Messaging Surface

Create an `aiSurfaces` folder in your deployment bundle. Inside it, create a file named `{the_unique_dev_name_from_step_2}.aiSurface`. The file’s developer name must match the `surface` value you set in Step 2.

The customizable surface must include all four out-of-the-box Messaging response formats so that standard Messaging behavior continues to work.

```
<?xml version="1.0" encoding="UTF-8"?>
<AiSurface xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>Customizable Messaging connection</description>
    <instructions>
        <instruction>Do not use any of the SURFACE_ACTION__* response formats when none of the instructions below are met.</instruction>
        <sortOrder>1</sortOrder>
    </instructions>
    <instructions>
        <instruction>Do not use the below instructions when the response contains more than 10 choices.</instruction>
        <sortOrder>2</sortOrder>
    </instructions>
    <instructions>
        <instruction>Do not use any of the SURFACE_ACTION__Messaging* type formatting when the response contains only a single, text-only choice and does not include images or URLs.</instruction>
        <sortOrder>3</sortOrder>
    </instructions>
    <masterLabel>Messaging</masterLabel>
    <responseFormats>
        <enabled>true</enabled>
        <responseFormat>SurfaceAction__MessagingChoices</responseFormat>
    </responseFormats>
    <responseFormats>
        <enabled>true</enabled>
        <responseFormat>SurfaceAction__MessagingChoicesWithImages</responseFormat>
    </responseFormats>
    <responseFormats>
        <enabled>true</enabled>
        <responseFormat>SurfaceAction__MessagingRichLink</responseFormat>
    </responseFormats>
    <responseFormats>
        <enabled>true</enabled>
        <responseFormat>SurfaceAction__MessagingTimePicker</responseFormat>
    </responseFormats>
    <source>SurfaceAction__Messaging</source>
    <surfaceType>Messaging</surfaceType>
</AiSurface>
```

For each custom messaging component you want the agent to use, add a `responseFormats` entry that references the developer name of your custom `AiResponseFormat`.

```
<responseFormats>
    <enabled>true</enabled>
    <responseFormat>Messaging_Form_Messaging_Component</responseFormat>
</responseFormats>
```

## Step 4: Create the Custom AiResponseFormat

Create an `aiResponseFormats` folder. Inside it, create a file named `{FormatDevName}.aiResponseFormat` for each custom messaging component.

This example defines a form messaging component. The `input` field references a deployed messaging component by developer name (or ID) using the `MessageDefinition` template schema. Set `input_strategy` to `use_template` so that the agent populates the template instead of generating raw JSON.

```
<?xml version="1.0" encoding="UTF-8"?>
<AiResponseFormat xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>A response action. Use this when the user wants to create a case. The user is presented with rich UI.</description>
    <input>{"template":{"messageType":"FormMessage","id":"{{ uuid4() }}","form":{"formatType":"MessageDefinition","messageDefinitionNameOrId":"Create_Case_Form"}},"input_strategy":"use_template"}</input>
    <instructions>
        <instruction>Always use this response format to create a case.</instruction>
        <sortOrder>1</sortOrder>
    </instructions>
    <masterLabel>Messaging Form Messaging Component</masterLabel>
</AiResponseFormat>
```

## Form Template Schema

Use this template schema for form messaging components. The `input` field on the `AiResponseFormat` must be a single-line, JSON-encoded string. The expanded version here is shown for readability only.

```
{
  "template": {
    "messageType": "FormMessage",
    "id": "{{ uuid4() }}",
    "form": {
      "formatType": "MessageDefinition",
      "messageDefinitionNameOrId": "Create_Case_Form"
    }
  },
  "input_strategy": "use_template"
}
```

 
| Field | Description |
| --- | --- |
| `template.messageType` | The messaging component type. Use `FormMessage` for form components. |
| `template.id` | A unique identifier for the message. Use `{{ uuid4() }}` to generate one at run time. |
| `template.form.formatType` | The reference type for the component. Use `MessageDefinition` to reference a deployed messaging component. |
| `template.form.messageDefinitionNameOrId` | The ID or developer name of the deployed messaging component that the agent renders. Replace it with your component’s value. |
| `input_strategy` | Set to `use_template` so that the agent populates the template instead of generating raw JSON. |

## Step 5: Create the package.xml File

Create a `package.xml` file at the root of your deployment bundle that declares all three metadata types.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>AiResponseFormat</name>
    </types>
    <types>
        <members>*</members>
        <name>AiSurface</name>
    </types>
    <types>
        <members>*</members>
        <name>GenAiPlannerBundle</name>
    </types>
    <version>66.0</version>
</Package>
```

## Step 6: Deploy

Deploy the metadata with Salesforce CLI.

```
sf project deploy start --manifest metadataToDeploy/package.xml
```

You can also deploy with your preferred Metadata API tool. If you deploy incrementally, deploy `AiResponseFormat` entities before `AiSurface` entities, because the surface references the response formats.

## See Also

- [Messaging Component Types and Formats](https://help.salesforce.com/s/articleView?id=service.messaging_component_formats.htm&release=264.0.0&type=5 "With messaging components, you can send structured content such as questions with options in enhanced Messaging channels and Enhanced Chat. Learn the purpose, format, and setup process of each component type.")
- [Enhanced Web Chat](https://developer.salesforce.com/docs/service/messaging-web/guide/introduction.html)
- [Set Up a Custom Connection](https://developer.salesforce.com/docs/ai/agentforce/guide/custom-connections.html)
- [Response Format Examples for Custom Connections](https://developer.salesforce.com/docs/ai/agentforce/guide/custom-connections-response-formats.html)