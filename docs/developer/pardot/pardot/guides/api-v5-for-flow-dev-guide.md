---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ed689a85ebefff1b81a2cec850e81e5f26496dc3f1a21a9a8bd233da76b42ff
title: API V5 for Flow Development Guide
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/api-v5-for-flow-dev-guide.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/api-v5-for-flow-dev-guide.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab1d270bb2f2eb5b2917c26816ee5d29922a20ea9d45f55ba28650ac0d37549e
products:
  - Marketing Cloud Account Engagement
---
# API V5 for Flow Development Guide

## Introduction

With API V5 for Flow, admins can manage their content and customize their management processes in powerful, new ways.

Use API V5 Flow for these actions.

1. Import Content Templates
2. Connect external content builders to Account Engagement
3. Copy content and assets between business units
4. Copy assets from Sandbox to Production orgs and vice versa

## Basics of Salesforce Flow

Build custom user interfaces, create custom tasks, and schedule automated workflows by using Salesforce Flow.

This guide focuses on-screen flow use cases. To learn about other Salesforce Flow use cases, and to learn more about flow in general, refer to these Trailheads.

1. [Flow Trail](https://trailhead.salesforce.com/content/learn/trails/build-flows-with-flow-builder)
2. [Schedule-Triggered Flows](https://help.salesforce.com/apex/HTViewHelpDoc?id=sf.flow_considerations_trigger_schedule.htm&language=en_US)
3. [Flow Types](https://help.salesforce.com/s/articleView?id=sf.flow_concepts_type.htm&language=en_US&r=https%3A%2F%2Fwww.google.com%2F&type=5)

This guide assumes you have a baseline understanding of Salesforce Flow. Flow will seem familiar to users of Engagement Studio, in that it also includes:

1. A Visual Builder Interface using a Canvas
2. Top-to-Bottom Workflow using Steps
3. Salesforce Object Triggers (Flow doesn’t have the concept of triggers within a flow)
4. Three basic concepts for screen flows:
   - Screens - Used to Interact with User and Gather Input
   - Actions - Used to Retrieve Data or Execute an Action
   - Conditions - Used to create criteria to determine a path

Because it’s designed for general processes, Flow is more advanced than Engagement Studio. Note these capabilities.

1. Define objects
2. Add custom actions
3. Perform loops
4. Package Flows

## API V5 Flow Actions

API V5 is integrated into Flow using Apex Invocable Actions, which expose the Account Engagement API to Flow.
With Flow, you can perform these general functions.

1. Generate Picklists

- Use: A user can search for and select a record.
- Input:

  - Object Name
  - Business Unit ID

- Output

  - JSON String of Content Name, Content Record IDs

2. Create an Asset

- Use: Creates a content record.
- Action Naming Schema: Create X Record
- Input:

  - Asset ID

3. Read an Asset

- Use: Retrieve all the data for an asset.
- Action Naming Schema: Read X Record

- Input:

  - Asset ID

- Output:

  - Content Record

To store the results of the Read and Create actions, each supported object needs an associated Apex Defined Object Class to represent the data in the object.

## Getting Started Checklist

- Access to Salesforce org with Marketing Cloud Account Engagement
- User Access to build and run Flows
- User Access to relevant business units
- Install the latest Marketing Cloud Account Engagement Managed Package

## API V5 for Flow Actions

### Bulk Action Endpoints

**Get My Business Unit**
<br>Retrieves the list of business units relevant to a given user.

| API Object                                                                                                                                                     | Inputs                                                                                                                                                                                                                                                 | Outputs                                                                                            | Additional Details                                                                          |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| [Business Unit Context](https://developer.salesforce.com/docs/atlas.en-us.238.0.chatterapi.meta/chatterapi/connect_resources_pardot_business_unit_context.htm) | **From Sandbox (Boolean)**<br />Choose to query for Business Units from the Sandbox (applicable for Sandbox-Production Bulk Asset Copy Flow).Overrides the Folder<br /><br/>**Named Credential (String)**<br />Use for Salesforce Metadata API Access. | **Picklist Output (Object List)**<br />A list of business units names and IDs.Overrides the Folder | The results only include the business units that the active user of the flow has access to. |

**Generate Flow Context**
<br>Combine all the variables, and then generate a context that can be used as an input for all the invocable actions.

| Inputs                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Outputs                                                                                                                                                                                                                         | Additional Details                                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| **Interview Guide (String)**<br />The value of $Flow.InterviewGuide.Overrides the Folder<br /><br/>**Named Credential to Use for Account Engagement API Access (String - Optional)**<br />API name to access cross-org Account Engagement API.Overrides the Folder<br /><br/>**Production Business Unit ID (String - Optional)**<br /><br/>**Sandbox Business Unit ID (String - Optional)**<br /><br/>**Copy from Production to Sandbox (Boolean - Optional)**<br />True when copying from Sandbox to Production org. The default value is null. | **Message (String)**<br />An action success or failure message.<br /><br/>**Is Success? (Boolean)**<br />An action success or failure indicator.<br /><br/>**Flow Context (FlowContextModel)**<br />The generated Flow Context. | All the fields except the Interview Guide are only applicable when copying assets from Sandbox to Production orgs and vice versa. |

**Get Dropdown Options**
<br>Retrieves a list of options for the given object and business unit.

| API Object | Inputs                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Outputs                                                                                         | Additional Details                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Multiple   | **Business Unit ID (String)**<br />The ID of the business unit to access.<br /><br/>**Query Object (String)**<br />The V5 API name of the object that you want to retrieve dropdown options.<br /><br/>**Field Parameters (String - Optional)**<br />The fields to use for the name and value for the dropdown. The default is “id, name” and, for most objects, doesn’t require a change.<br /><br/>**Flow Context (FlowContextModel)**<br />Context generated using Generate Flow Context invocable action. | **Picklist Output (PickListOutput[])**<br />The names and values of the returned object records | The action uses the API V5 query API, so it follows any query data restrictions that exist for that object. For example, the HTML field for email templates can’t be returned in a query.<br><br />**Objects Supported:**<br /><ul><li>email-templates</li><li>custom-fields</li><li>custom-redirects</li><li>files</li><li>folders</li><li>campaigns</li><li>tracker-domains</li><li>engagement-studio-programs</li><li>forms</li><li>form-handlers</li><li>dynamic-content</li><li>landing-pages</li><li>layout-templates</li></ul> |

**Get Email Template**
<br>Retrieves the details of an Email Template.

| API Object                                                                                            | Inputs                                                                                                                                                                                                                    | Outputs                                                                                                                                                                                                                                     |
| ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Email Template](https://developer.salesforce.com/docs/marketing/pardot/guide/email-template-v5.html) | **Business Unit ID (String)**<br />The ID of the business unit to access.<br /><br/>**Email Template (Object)** <br />An Email Template object record. Able to pass the object returned in the Get Email Template action. | **Message (String)**<br />An action success or failure message.<br /><br/>**Is Success? (Boolean)**<br />An action success or failure indicator.<br /><br/>**Email Template (Object)**<br />The Email Template represented by the input ID. |

**Copy Email Template**
<br>Creates an Email Template by using the provided inputs.

| API Object                                                                                            | Inputs                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Outputs                                                                                                                                                                                                                       |
| ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Email Template](https://developer.salesforce.com/docs/marketing/pardot/guide/email-template-v5.html) | **Business Unit ID (String)**<br />The ID of the business unit to access.<br /><br/>**Campaign ID (String - Optional)**<br />Overrides the Campaign to use when creating the Email Template.<br /><br/>**Folder ID (String - Optional)**<br />Overrides the Folder to use when creating the email template.<br /><br/>**Tracker Domain ID (String - Optional)**<br />Overrides the tracker domain to use when creating the email template.<br /><br/>**Email Template (Object)**<br />An email template object record. Able to pass the object returned in the Get Email Template action. | **Message (String)**<br />An action success or failure message.<br /><br/>**Is Success? (Boolean)**<br />An action success or failure indicator.<br /><br/>**Email Template (Object)**<br />The newly created Email Template. |

**Get Custom Redirect**
<br>Retrieves the details of a Custom Redirect.

| API Object                                                                                              | Inputs                                                                                                                                                                                                                                                                                                            | Outputs                                                                                                                                                                                                                                       |
| ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Custom Redirect](https://developer.salesforce.com/docs/marketing/pardot/guide/custom-redirect-v5.html) | **Business Unit ID (String)**<br />The ID of the business unit to access.<br /><br/>**Custom Redirect (String)**<br />The ID of the Custom Redirect that you want to retrieve.<br /><br/>**Flow Context (FlowContextModel - Optional)**<br />Flow context generated using Generate Flow Context invocable action. | **Message (String)**<br />An action success or failure message.<br /><br/>**Is Success? (Boolean)**<br />An action success or failure indicator.<br /><br/>**Custom Redirect (Object)**<br />The Custom Redirect represented by the input ID. |

**Copy Custom Redirect**
<br>Creates a Custom Redirect by using the provided inputs.

| API Object                                                                                              | Inputs                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Outputs                                                                                                                                                                                                                       |
| ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Custom Redirect](https://developer.salesforce.com/docs/marketing/pardot/guide/custom-redirect-v5.html) | **Business Unit ID (String)**<br />The ID of the business unit to access.<br /><br/>**Campaign ID (String)**<br />Overrides the Campaign to use when creating the Custom Redirect.<br /><br/>**Folder ID (String)**<br />Overrides the Folder used to use when creating the Custom Redirect.<br /><br/>**Tracker Domain ID (String)**<br />Overrides the Tracker Domain to use when creating the Custom Redirect.<br /><br/>**Custom Redirect (CustomRedirectModel)**<br />A Custom Redirect object record. Can pass the object returned in the Get Custom Redirect action as an input.<br /><br/>**Flow Context (FlowContextModel)**<br />Flow context generated using Generate Flow Context invocable action. | **Message (String)**<br />An action success or failure message.<br /><br/>**Is Success? (Boolean)**<br>An action success or failure indicator.<br /><br/>**Custom Redirect (Object)**<br />The newly created Custom Redirect. |

**Get Custom Field**
<br>Retrieves the details of a Custom Field.

| API Object                                                                                        | Inputs                                                                                                                                                                                                                                                                                              | Outputs                                                                                                                                                                                                                                         |
| ------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Custom Field](https://developer.salesforce.com/docs/marketing/pardot/guide/custom-field-v5.html) | **Business Unit ID (String)**<br />The ID of the business unit to access.<br /><br/>**Custom Field ID (String)**<br />The ID of the Custom Field that you want to retrieve.<br /><br/>**Flow Context (FlowContextModel)**<br />Flow context generated using Generate Flow Context invocable action. | **Message (String)**<br />An action success or failure message.<br /><br/>**Is Success? (Boolean)**<br>An action success or failure indicator.<br /><br/>**Custom Field (CustomFieldModel)**<br />The Custom Field represented by the input ID. |

**Copy Custom Field**
<br>Creates a Custom Field using the provided inputs.

| API Object                                                                                              | Inputs                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Outputs                                                                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Custom Redirect](https://developer.salesforce.com/docs/marketing/pardot/guide/custom-redirect-v5.html) | **Business Unit ID (String)**<br />The ID of the business unit to access.<br /><br/>**Campaign ID (String)**<br />Overrides the Campaign to use when creating the Custom Redirect.<br /><br/>**Folder ID (String)**<br />Overrides the Folder used to use when creating the Custom Redirect.<br /><br/>**Tracker Domain ID (String)**<br />Overrides the Tracker Domain to use when creating the Custom Redirect.<br /><br/>**Custom Redirect (CustomRedirectModel)**<br />A Custom Redirect object record. Can pass the object returned in the Get Custom Redirect action as an input.<br /><br/>**Flow Context (FlowContextModel)**<br />Flow context generated using Generate Flow Context invocable action. | **Message (String)**<br />An action success or failure message.<br /><br/>**Is Success? (Boolean)**<br>An action success or failure indicator.<br /><br/>**Custom Redirect (Object)**<br />The newly created Custom Field. |

**Get Dynamic Content**
<br>Retrieves the details of Dynamic Content.

| API Object                                                                                              | Inputs                                                                                                                                                                                                                                                                                                                      | Outputs                                                                                                                                                                                                                                                 |
| ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Dynamic Content](https://developer.salesforce.com/docs/marketing/pardot/guide/dynamic-content-v5.html) | **Business Unit ID (String)**<br />The ID of the business unit to access.<br /><br/>**Custom Dynamic Content ID (String)**<br />The ID of the Dynamic Content that you want to retrieve.<br /><br/>**Flow Context (FlowContextModel - Optional)**<br />Flow context generated using Generate Flow Context invocable action. | **Message (String)**<br />An action success or failure message.<br /><br/>**Is Success? (Boolean)**<br>An action success or failure indicator.<br /><br/>**Dynamic Content(DynamicContentModel)**<br />The Dynamic Content represented by the input ID. |

**Copy Dynamic Content**
<br>Creates new Dynamic Content using the provided inputs.

| API Object                                                                                              | Inputs                                                                                                                                                                                                                                                                                                             | Outputs                                                                                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Dynamic Content](https://developer.salesforce.com/docs/marketing/pardot/guide/dynamic-content-v5.html) | **Business Unit ID (String)**<br />The ID of the business unit to access.<br /><br/>**Folder ID (String)**<br />Overrides the Folder to use when creating the Dynamic Content.<br /><br/>>**Flow Context (FlowContextModel - Optional)**<br />Flow context generated using Generate Flow Context invocable action. | **Message (String)**<br />An action success or failure message.<br /><br/>**Is Success? (Boolean)**<br>An action success or failure indicator.<br /><br/>**Dynamic Content (DynamicContentModel)**<br />The newly created Dynamic Content. |

**Get Engagement Studio Program**
<br>Retrieves the details of an Engagement Studio Program.

| API Object                                                                                                                  | Inputs                                                                                                                                                                                                                                                                                                                                   | Outputs                                                                                                                                                                                                                                                                               |
| --------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Engagement Studio Program](https://developer.salesforce.com/docs/marketing/pardot/guide/engagement-studio-program-v5.html) | **Business Unit ID (String)**<br />The ID of the business unit to access.<br /><br/>**Engagement Studio Program ID (String)**<br />The ID of the Engagement Studio Program that you want to retrieve.<br /><br/>**Flow Context (FlowContextModel - Optional)**<br />Flow context generated using Generate Flow Context invocable action. | **Message (String)**<br />An action success or failure message.<br /><br/>**Is Success? (Boolean)**<br>An action success or failure indicator.<br /><br/>**Engagement Studio Program (EngagementStudioProgramModel)**<br />The Engagement Studio Program represented by the input ID. |

**Copy Engagement Studio Program**
<br>Creates an Engagement Studio Program using the provided inputs.

| API Object                                                                                                                  | Inputs                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Outputs                                                                                                                                                                                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Engagement Studio Program](https://developer.salesforce.com/docs/marketing/pardot/guide/engagement-studio-program-v5.html) | **Business Unit ID (String)**<br />The ID of the business unit to access.<br /><br/>**Destination Business Unit ID (String)**<br />The ID of the business unit to access.<br /><br/>**Folder ID (String)**<br />Overrides the Folder to use when creating the Engagement Studio Program.<br /><br/>**Engagement Studio Program (EngagementStudioProgramModel)**<br />An Engagement Studio Program object record. Can pass the object returned in the Get Engagement Studio Program action as an input.<br /><br/>**Flow Context (FlowContextModel - Optional)**<br />Flow context generated using Generate Flow Context invocable action. | **Message (String)**<br />An action success or failure message.<br /><br/>**Is Success? (Boolean)**<br>An action success or failure indicator.<br /><br/>**Engagement Studio Program (EngagementStudioProgramModel)**<br />The newly created Engagement Studio Program. |

**Get File**
<br>Retrieves the details of a File.

| API Object                                                                        | Inputs                                                                                                                                                                                                                                                                                         | Outputs                                                                                                                                                                                                                  |
| --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [File](https://developer.salesforce.com/docs/marketing/pardot/guide/file-v5.html) | **Business Unit ID (String)**<br />The ID of the business unit to access.<br /><br/>**File ID (String)**<br />The ID of the File that you want to retrieve.<br /><br/>**Flow Context (FlowContextModel - Optional)**<br />Flow context generated using Generate Flow Context invocable action. | **Message (String)**<br />An action success or failure message.<br /><br/>**Is Success? (Boolean)**<br>An action success or failure indicator.<br /><br/>**File (FileModel)**<br />The File represented by the input ID. |

**Copy File**
<br>Creates a File using the provided inputs.

| API Object                                                                        | Inputs                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Outputs                                                                                                                                                                                                    |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [File](https://developer.salesforce.com/docs/marketing/pardot/guide/file-v5.html) | **Business Unit ID (String)**<br />The ID of the business unit to access.<br /><br/>**File ID (String)**<br />**Campaign ID (String - Optional)**<br />Overrides the Campaign to use when creating the file.<br /><br/>**Folder Id (String)**<br />Overrides the Folder to use when creating the File.<br /><br/>**Tracker Domain ID (String)**<br />Overrides the tracker domain to use when creating the File.<br /><br/>**File (FileModel)**<br />A File object record. Can pass the object returned in the Get File action as an input.<br /><br/>**Flow Context (FlowContextModel - Optional)**<br />Flow context generated using Generate Flow Context invocable action. | **Message (String)**<br />An action success or failure message.<br /><br/>**Is Success? (Boolean)**<br>An action success or failure indicator.<br /><br/>**File (FileModel)**<br />The newly created File. |

**Get Form**
<br>Retrieves the details of a Form.

| API Object                                                                        | Inputs                                                                                                                                                                                                                                                                                         | Outputs                                                                                                                                                                                                                  |
| --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Form](https://developer.salesforce.com/docs/marketing/pardot/guide/form-v5.html) | **Business Unit ID (String)**<br />The ID of the business unit to access.<br /><br/>**Form ID (String)**<br />The ID of the Form that you want to retrieve.<br /><br/>**Flow Context (FlowContextModel - Optional)**<br />Flow context generated using Generate Flow Context invocable action. | **Message (String)**<br />An action success or failure message.<br /><br/>**Is Success? (Boolean)**<br>An action success or failure indicator.<br /><br/>**Form (FormModel)**<br />The Form represented by the input ID. |

**Copy Form**
<br>Creates a Form by using the provided inputs.

| API Object                                                                        | Inputs                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Outputs                                                                                                                                                                                                    |
| --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Form](https://developer.salesforce.com/docs/marketing/pardot/guide/form-v5.html) | **Source Business Unit ID (String)**<br />The ID of the business unit to access.<br /><br/>**Destination Business Unit ID**<br />The ID of the business unit to access.<br /><br/>**Campaign ID (String)**<br />Overrides the Campaign to use when creating the Form.<br /><br/>**Folder ID (String)**<br />Overrides the Folder to use when creating the Form.<br /><br/>**Tracker Domain ID (String)**<br />Overrides the tracker domain to use when creating the Form.<br /><br/>**Layout Template ID (String)**<br />Overrides layout template to use when creating the Form.<br /><br/>**Form (FormModel)**<br />A Form object record. Can pass the object returned in the Get Form action as an input.<br /><br/>**Flow Context (FlowContextModel - Optional)**<br />Flow context generated using Generate Flow Context invocable action. | **Message (String)**<br />An action success or failure message.<br /><br/>**Is Success? (Boolean)**<br>An action success or failure indicator.<br /><br/>**Form (FormModel)**<br />The newly created Form. |

**Get Form Handler**
<br>Retrieves the details of a Form Handler.

| API Object                                                                                        | Inputs                                                                                                                                                                                                                                                                                                         | Outputs                                                                                                                                                                                                                                         |
| ------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Form Handler](https://developer.salesforce.com/docs/marketing/pardot/guide/form-handler-v5.html) | **Business Unit ID (String)**<br />The ID of the business unit to access.<br /><br/>**Form Handler ID (String)**<br />The ID of the Form Handler that you want to retrieve.<br /><br/>**Flow Context (FlowContextModel - Optional)**<br />Flow context generated using Generate Flow Context invocable action. | **Message (String)**<br />An action success or failure message.<br /><br/>**Is Success? (Boolean)**<br>An action success or failure indicator.<br /><br/>**Form Handler (FormHandlerModel)**<br />The Form Handler represented by the input ID. |

**Copy Form Handler**
<br>Creates a Form Handler using the provided inputs.

| API Object                                                                                        | Inputs                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Outputs                                                                                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Form Handler](https://developer.salesforce.com/docs/marketing/pardot/guide/form-handler-v5.html) | **Source Business Unit ID (String)**<br />The ID of the business unit to access.<br /><br/>**Destination Business Unit ID**<br />The ID of the business unit to access.<br /><br/>**Campaign ID (String)**<br />Overrides the Campaign to use when creating the Form.<br /><br/>**Folder ID (String)**<br />Overrides the Folder to use when creating the Form.<br /><br/>**Tracker Domain ID (String)**<br />Overrides the tracker domain to use when creating the Form Handler.<br /><br/>**Form Handler (FormHandlerModel)**<br />A Form Handler object record. Can pass the object returned in the Get Form Handler action as an input.<br /><br/>**Flow Context (FlowContextModel - Optional)**<br />Flow context generated using Generate Flow Context invocable action. | **Message (String)**<br />An action success or failure message.<br /><br/>**Is Success? (Boolean)**<br>An action success or failure indicator.<br /><br/>**Form Handler (FormHandlerModel)**<br />The newly created Form Handler. |

**Get Layout Template**
<br>Retrieves the details of a Layout Template.

| API Object                                                                                              | Inputs                                                                                                                                                                                                                                                                                                               | Outputs                                                                                                                                                                                                                                                  |
| ------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Layout Template](https://developer.salesforce.com/docs/marketing/pardot/guide/layout-template-v5.html) | **Business Unit ID (String)**<br />The ID of the business unit to access.<br /><br/>**Layout Template ID (String)**<br />The ID of the Layout Template that you want to retrieve.<br /><br/>**Flow Context (FlowContextModel - Optional)**<br />Flow context generated using Generate Flow Context invocable action. | **Message (String)**<br />An action success or failure message.<br /><br/>**Is Success? (Boolean)**<br>An action success or failure indicator.<br /><br/>**Layout Template (LayoutTemplateModel)**<br />The Layout Template represented by the input ID. |

**Copy Layout Template**
<br>Creates a Layout Template using the provided inputs.

| API Object                                                                                              | Inputs                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Outputs                                                                                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Layout Template](https://developer.salesforce.com/docs/marketing/pardot/guide/layout-template-v5.html) | **Business Unit ID (String)**<br />The ID of the business unit to access.<br /><br/>**Folder ID (String)**<br />Overrides the Folder to use when creating the Layout Template.<br /><br/>**Layout Template ID (String)**<br />Overrides the layout template object record. Can pass the object returned in the Get Layout Template action as an input.<br /><br/>**Layout Template (LayoutTemplateModel)**<br />A Layout Template object record. Can pass the object returned in the Get Layout Template action as an input.<br /><br/>**Flow Context (FlowContextModel - Optional)**<br />Flow context generated using Generate Flow Context invocable action. | **Message (String)**<br />An action success or failure message.<br /><br/>**Is Success? (Boolean)**<br>An action success or failure indicator.<br /><br/>**Layout Template (LayoutTemplateModel)**<br />The newly created Layout Template. |

**Get Landing Page**
<br>Retrieves the details of a Landing Page.

| API Object                                                                                        | Inputs                                                                                                                                                                                                                                                                                                         | Outputs                                                                                                                                                                                                                                         |
| ------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Landing Page](https://developer.salesforce.com/docs/marketing/pardot/guide/landing-page-v5.html) | **Business Unit ID (String)**<br />The ID of the business unit to access.<br /><br/>**Landing Page ID (String)**<br />The ID of the Landing Page that you want to retrieve.<br /><br/>**Flow Context (FlowContextModel - Optional)**<br />Flow context generated using Generate Flow Context invocable action. | **Message (String)**<br />An action success or failure message.<br /><br/>**Is Success? (Boolean)**<br>An action success or failure indicator.<br /><br/>**Landing Page (LandingPageModel)**<br />The Landing Page represented by the input ID. |

**Copy Landing Page**
<br>Creates a Landing Page using the provided inputs.

| API Object                                                                                        | Inputs                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Outputs                                                                                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Landing Page](https://developer.salesforce.com/docs/marketing/pardot/guide/landing-page-v5.html) | **Source Business Unit ID (String)**<br />The ID of the business unit to access.<br /><br/>**Destination Business Unit ID**<br />The ID of the business unit to access.<br /><br/>**Campaign ID (String - Optional)**<br />Overrides the Campaign to use when creating the Landing Page.<br /><br/>**Folder ID (String)**<br />Overrides the Folder to use when creating the Landing Page.<br /><br/>**Folder ID (String)**<br />Overrides the Folder to use when creating the Landing Page.<br /><br/>**Tracker Domain ID (String - Optional)**<br />Overrides the tracker domain to use when creating the Landing Page.<br /><br/>**Landing Page (LandingPageModel)**<br />A Landing Page object record. Can pass the object returned in the Get Landing Page action as an input.<br /><br/>**Flow Context (FlowContextModel - Optional)**<br />Flow context generated using Generate Flow Context invocable action. | **Message (String)**<br />An action success or failure message.<br /><br/>**Is Success? (Boolean)**<br>An action success or failure indicator.<br /><br/>**Landing Page (LandingPageModel)**<br />The newly created Landing Page. |

## API V5 for Flow Lightning Web Components

| LWC               | Purpose                                                   | Input                                                                                                                                                                                                                                                                                                                                                                                                                     | Output                                                                                                                                                                             |
| ----------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| combobox          | Type ahead search with multi-select/single-select option. | `label: String:`<br><br/>`required: Boolean`<br/>`multiSelect: Boolean` <br>whether the combobox is multi-select or not<br><br/>`messageWhenInvalid: String`<br>Displays the given error with this message if necessary is true and the user doesn’t select the value.<br><br/>`options: PicklistOutput[]`                                                                                                                | `selectedValue: String`<br>Returns selected value for single-select combobox.<br/>`selectedValues: String[]`<br>Returns a list of selected values for a multi-select combobox.<br> |
| previewAssets     | Preview the asset in a tabular format with given data.    | `emailTemplates: EmailTemplateModel[]`<br><br/>`customRedirects: CustomRedirectModel[]`<br/>`files: FileModel[]`<br/>`customFields: CustomFieldModel[]`<br/>`engagementStudioPrograms: EngagementStudioProgramModel[]]` <br/>`layoutTemplates: LayoutTemplateModel[]` <br/>`formHandlers: FormHandlerModel[]`<br/>`dynamicContent: DynamicContentModel[]`<br/>`forms: FormModel[]`<br/>`landingPages: LandingPageModel[]` | Displays the assets on the flow `screen`.                                                                                                                                          |
| progressIndicator | Displays progress based on provided current step.         | `currentStep: Integer`                                                                                                                                                                                                                                                                                                                                                                                                    | Displays the progress indicator (steps) on the flow screen.                                                                                                                        |

## API V5 for Flow Apex Defined Objects

These sections detail the unique objects provided in the API V5 for Flow toolkit.

### Picklist Output

The following is a general class to store picklist values for Account Engagement objects. A picklist output includes a display value that shows the user, and a reference ID to retrieve the record the user selects.

```apex
PicklistOutput {
    String id;
    String name;
    String domain; // to support tracker-domain picklist
}
```

### Email Template

The Email Template model represents an Account Engagement Email Template.

```apex
EmailTemplateModel {
Integer id;
String name;
String subject;
String htmlMessage;
String textMessage;
Boolean isOneToOneEmail;
Boolean isAutoResponderEmail;
Boolean isDripEmail;
Boolean isListEmail;
List<SenderOption> senderOptions;
Integer trackerDomainId;
Integer folderId;
String type;
Integer campaignId;

    SenderOption {
        String type;
        String address;
        String name;
}
```

### Custom Redirect

The custom redirect model represents an Account Engagement Custom Redirect.

```apex
CustomRedirectModel {
    Integer id;
    String name;
    String destinationUrl;
    Integer folderId;
    Integer campaignId;
    Integer trackerDomainId;
    String vanityUrlPath;
    String gaCampaign;
    String gaContent;
    String gaMedium;
    String gaSource;
    String gaTerm;
}
```

### Custom Field

The Custom Field model represents an Account Engagement Custom Field.

```apex
CustomFieldModel {
    String fieldId;
    Integer id;
    Boolean isRecordMultipleResponses;
    Boolean isRequired;
    Boolean isUseValues;
    String name;
    String salesforceId;
    String type;
    String statusText;
    String errorMessage;
}
```

### File

The File model represents an Account Engagement File.

```apex
FileModel {
    Integer id;
    String name;
    Integer folderId;
    Integer campaignId;
    Integer trackerDomainId;
    String url;
    String statusText;
    String errorMessage;
}
```

### Engagement Studio Program

The Engagement Studio Program model represents an Account Engagement Studio Program.

```apex
EngagementStudioProgramModel {
    Integer id;
    String name;
    Integer folderId;
    String statusText;
    String errorMessage;
}
```

### Form

The Form model represents an Account Engagement Form.

```apex
FormModel {
    Integer id;
    String name;
    Integer campaignId;
    Integer folderId;
    Integer trackerDomainId;
    Integer layoutTemplateId;
    String submitButtonText;
    String redirectLocation;
    String thankYouContent;
    String thankYouCode;
    String beforeFormContent;
    String afterFormContent;
    String fontSize;
    String fontFamily;
    String fontColor;
    String labelAlignment;
    String radioAlignment;
    String checkboxAlignment;
    String requiredCharacter;
    Boolean showNotProspect;
    Boolean isAlwaysDisplay;
    Boolean isCaptchaEnabled;
    Boolean isCookieless;
    String statusText;
    String errorMessage;
}
```

### Form Handler

The Form Handler model represents an Account Engagement Form Handler.

```apex
FormHandlerModel {
    Integer id;
    String name;
    Integer folderId;
    Integer campaignId;
    Integer trackerDomainId;
    Boolean isDataForwarded;
    String successLocation;
    String errorLocation;
    Boolean isAlwaysEmail;
    Boolean isCookieless;
    String statusText;
    String errorMessage;
}
```

### Dynamic Content

The Dynamic Content model represents an Account Engagement Dynamic Content.

```apex
DynamicContentModel {
    String name;
    Integer id;
    String baseContent;
    String basedOnProspectApiFieldId;
    Integer folderId;
    Integer trackerDomainId;
    List<DynamicContentVariationModel> variations;
    String statusText;
    String errorMessage;
}
```

### Landing Page

The Landing Page model represents an Account Engagement Landing Page.

```apex
LandingPageModel {
    Integer id;
    String name;
    Integer campaignId;
    Integer formId;
    Integer layoutTemplateId;
    String title;
    String description;
    Boolean isDoNotIndex;
    String vanityUrlPath;
    String scriptFragment;
    String redirectLocation;
    Integer trackerDomainId;
    Integer folderId;
    String archiveDate;
    String content;
    String openingGeneralContent;
    String statusText;
    String errorMessage;
}
```

### Layout Template

The Layout Template model represents an Account Engagement Layout Template.

```apex
LayoutTemplateModel {
    Integer id;
    String name;
    String layoutContent;
    String formContent;
    Boolean isIncludeDefaultCss;
    Integer folderId;
    String statusText;
    String errorMessage;
}
```

### Flow Context

The Flow Context model represents a GenerateFlowContext invocable action.

```apex
FlowContextModel {
    Boolean isDefaultFlow = false;
    String accountEngagementSandboxBUCredential;
    String productionBusinessUnitId;
    String sandboxBusinessUnitId;
    Boolean productionToSandbox;
}
```

## Cross-Business-Unit Asset Copy Flow Walkthrough

You can find the provided flow, **Account Engagement Bulk Asset Copy**, from **Setup** →**Flow**. This default flow provides a moderately complex example of how a copy flow is built.

The flow just repeats the same basic pattern on multiple assets.

The steps are:

- Determine the Business Unit that contains the assets you want to copy, and the Business Unit that you want to copy those assets into
- Select the assets to copy
- Read the assets to copy
- Configure the assets for copying
- Create the copied assets

To start, pull the available Business Units and select the source and destination.

![Select business units after the flow start step](https://developer.salesforce.com/docs/media/mcae_api_flow1.png)

Next, pull the picklist values used for the rest of the flow.

![Add assets to the flow](https://developer.salesforce.com/docs/media/mcae_api_flow2.png)

These queries are made to prepare for selecting and configuring the assets to copy.

- Configuration
  - Campaigns
  - Folders
  - Tracker Domains
- Assets
  - Email Templates
  - Custom Fields
  - Custom Redirects
  - Files
  - Engagement Studio Programs

Select the assets to copy and validate to ensure a copy can occur.

![Select assets to copy screen in flow](https://developer.salesforce.com/docs/media/mcae_api_flow3.png)

A screen presents a dropdown for each asset using a multi-select picklist, allowing for multiple options per dropdown.

If any assets are selected, the process continues to read the assets.

The following loops, repeated for each asset, pull the asset data from the source business unit.

![Flow loop](https://developer.salesforce.com/docs/media/mcae_api_flow4.png)

The loop goes through each asset selected and reads its record from the source business unit, adding it to a new collection.

The loop repeats for each asset so that all the data for copying is available for later steps.

After all the information is read, summary information is presented to confirm the correct files are copied.

From here, configure the campaign, folder, and tracker domain to use in the destination business unit.

![Configure campaign and folder in Flow](https://developer.salesforce.com/docs/media/mcae_api_flow5.png)

The second set of loops go through each copy request and creates the record in the destination business unit.

![Copy assets in Flow](https://developer.salesforce.com/docs/media/mcae_api_flow6.png)

The loop cycles through the selected asset records, using the field settings as input to the copy action.

The final step records the new records ID and provides success confirmation.

![Confirm copy in Flow](https://developer.salesforce.com/docs/media/mcae_api_flow7.png)

The same patterns apply for custom flows, only with a different set of loops to build a different bulk copy flow. With custom flows, you can also remove the loop to create copies one at a time.

## General Use Cases

Note: We recommend an understanding of the standard flow before attempting a custom flow.

### Cross-Business-Unit Asset Copy

Create a custom copy flow to move the right assets between business units. The standard process for a copy is to select the assets to copy, read the assets, and then create the assets using the read data.

### Integrate an External Builder

Select an asset in an external location and copy it into Account Engagement.

Note: This use case requires an invocable action be built for the external builder service to retrieve the desired content.

After the content is received, the remainder of the flow is the same.

1. Configure the asset.
2. Create the asset.

### Embed an Asset into Another Asset

Select an asset URL to embed into another piece of content.

This use case is more advanced and requires development to parse and embed the desired content. However, it’s possible to read the URL for forms, files, and custom redirects to embed them into HTML.

## Package a Flow

Flows built with API V5 for Flow can be packaged, so you can share them via AppExchange or make it easy to install into production.

The process of packaging a flow is the same as other packages. Under <b>Salesforce Setup</b>, go to <b>Package Manager</b>, and follow these steps.

1. Create a package
2. Add components to the package
3. Select the type Flow Definition.
4. Select your desired Flow Definition.
5. Upload the package
6. Install via the provided URL
