---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 674a566c5d8a5ec7a43fc8809b9883ab5e82939caf9abb8344bb80bd038cab7f
title: NtfcnDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/metadata-apis/meta-ntfcndefinition.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/meta-ntfcndefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e51c336c9629a0e9e69156c2bc9bc52495745ec081d8f568ab92dfc6808ff24a
products:
  - Agentforce IT Service
---

# NtfcnDefinition

Represents a notification definition, including the criteria that trigger the notification and the channels, recipients, and content used to deliver it. This type extends the Metadata metadata type and inherits its fullName field.

## File Suffix and Directory Location

NtfcnDefinition components have the suffix .ntfcnDefinition and are stored in the ntfcnDefinitions folder.

## Version

NtfcnDefinition components are available in API version 62.0 and later.

## Fields

### description

-   **Type**: string
-   **Description**: The description of the notification.

### fullName

-   **Type**: string
-   **Description**: Required. The unique name of the NtfcnDefinition component. Inherited from the Metadata metadata type. This field isn't updateable.

### masterLabel

-   **Type**: string
-   **Description**: Required. The name of the notification.

### notificationCriteria

-   **Type**: [NtfcnCriteria](#ntfcncriteria)[]
-   **Description**: The criteria that determine when the notification is triggered.

### notificationType

-   **Type**: string
-   **Description**: Required. Indicates whether the notification uses a standard or custom template.
-   **Possible values**:

    -   `Standard`
    -   `Custom`

### ntfcnChannelDefs

-   **Type**: [NtfcnChannelDef](#ntfcnchanneldef)[]
-   **Description**: The channel definitions that specify how the notification is delivered, such as by email, Slack, or Microsoft Teams.

### refObjectApiName

-   **Type**: string
-   **Description**: The API name of the sObject associated with the notification.

### referenceObject

-   **Type**: string
-   **Description**: Required. The trigger object associated with the notification, such as Incident, Problem, ChangeRequest, or Release.

### relatedObjectApiRef

-   **Type**: string
-   **Description**: The API name of the junction object used to track associations, disassociations, and changes, such as ProblemIncident.

### status

-   **Type**: string
-   **Description**: The status of the notification.
-   **Possible values**:

    -   `Active`
    -   `Inactive`
    -   `Draft`

### triggerEventType

-   **Type**: string
-   **Description**: Required. Indicates when the notification is sent, such as when a record is created or updated.
-   **Possible values**:

    -   `Create`
    -   `Update`
    -   `Child Associate`
    -   `Child Update`
    -   `Parent Update`

### usageType

-   **Type**: string
-   **Description**: Required. The usage type of the notification. This field keeps the notification data model generic across products, such as IT Service.

## NtfcnCriteria

### condition

-   **Type**: [NtfcnCondition](#ntfcncondition)[]
-   **Description**: The conditions that make up the notification criteria.

### criteriaName

-   **Type**: string
-   **Description**: The name of the notification criteria.

### customExpression

-   **Type**: string
-   **Description**: The custom logic expression used to evaluate the conditions in the notification criteria.

### expressionType

-   **Type**: string
-   **Description**: Required. The type of logic used to evaluate the conditions in the notification criteria.
-   **Possible values**:

    -   `And`
    -   `Or`
    -   `CustomLogic`

## NtfcnChannelDef

### active

-   **Type**: boolean
-   **Description**: Indicates whether the notification channel is active (`true`) or not (`false`).

### channelType

-   **Type**: string
-   **Description**: Required. The channel used to deliver the notification.
-   **Possible values**:

    -   `Email`
    -   `Slack`
    -   `Teams`
    -   `InApp`

### ntfcnChannelActionDefs

-   **Type**: [NtfcnChannelActionDef](#ntfcnchannelactiondef)[]
-   **Description**: The actions available on the notification for this channel.

### ntfcnChannelConts

-   **Type**: [NtfcnChannelCont](#ntfcnchannelcont)[]
-   **Description**: The content delivered on the notification for this channel.

### ntfcnChannelRecs

-   **Type**: [NtfcnChannelRec](#ntfcnchannelrec)[]
-   **Description**: The recipients of the notification for this channel.

## NtfcnCondition

### fieldName

-   **Type**: string
-   **Description**: Required. The API name of the field on the target object that's evaluated by the condition, such as Status or Priority.

### operator

-   **Type**: string
-   **Description**: Required. The operator used to compare the field to the value.
-   **Possible values**:

    -   `Equals`
    -   `GreaterThan`
    -   `GreaterOrEqual`
    -   `LessThan`
    -   `LessOrEqual`
    -   `Contains`
    -   `DoesNotContain`

### sequenceNumber

-   **Type**: int
-   **Description**: Required. The order in which the condition is evaluated.

### value

-   **Type**: string
-   **Description**: Required. The value that the field is compared to when the condition is evaluated.

## NtfcnChannelActionDef

### label

-   **Type**: string
-   **Description**: Required. The user-defined label of the action.

### notificationActionName

-   **Type**: string
-   **Description**: Required. The developer name of the action.

### targetReference

-   **Type**: string
-   **Description**: The reference to the ID of the action target.

### targetType

-   **Type**: string
-   **Description**: The type of action target, such as a Salesforce URL, Slack URL, in-app URL, or Microsoft Teams URL.

## NtfcnChannelCont

### emailTemplate

-   **Type**: string
-   **Description**: The email template included in the notification when the channel type is email.

### messageBody

-   **Type**: string
-   **Description**: The message body of the notification.

### messageTitle

-   **Type**: string
-   **Description**: The title, or subject, of the notification.

### senderEmailAddress

-   **Type**: string
-   **Description**: The sender email address used for email notifications.

## NtfcnChannelRec

### active

-   **Type**: boolean
-   **Description**: Indicates whether the recipient is active (`true`) or not (`false`).

### recipient

-   **Type**: string
-   **Description**: Required. The identifier of the notification recipient. The recipient can be an email address, a channel ID, or a user field on an object.

### recipientType

-   **Type**: string
-   **Description**: Required. The type of recipient, such as an email address, user field, Slack channel, in-app channel, or Microsoft Teams channel.

### targetIdentifier

-   **Type**: string
-   **Description**: The name of the destination Slack or Microsoft Teams app.

### teamIdentifier

-   **Type**: string
-   **Description**: The workspace ID or team ID of the recipient's Slack channel or Microsoft Teams channel.

## Declarative Metadata Sample Definition

A sample XML definition of a NtfcnDefinition component is shown here.

```nolang
<ntfcnDefinition>
    <fullName>MyNtfcnDefinition</fullName>
    <description>sampleValue</description>
    <masterLabel>sampleValue</masterLabel>
    <notificationCriteria>
        <!-- NtfcnCriteria fields -->
    </notificationCriteria>
    <notificationType>sampleValue</notificationType>
    <ntfcnChannelDefs>
        <!-- NtfcnChannelDef fields -->
    </ntfcnChannelDefs>
    <refObjectApiName>sampleValue</refObjectApiName>
    <referenceObject>sampleValue</referenceObject>
    <relatedObjectApiRef>sampleValue</relatedObjectApiRef>
    <status>sampleValue</status>
    <triggerEventType>sampleValue</triggerEventType>
    <usageType>sampleValue</usageType>
</ntfcnDefinition>
```

The following `package.xml` manifest retrieves the NtfcnDefinition component.

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<!--
   ~ Copyright 2020 Salesforce, Inc.
   ~ All Rights Reserved
   ~ Company Confidential
-->
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
   <types>
      <members>*</members>
      <name>NtfcnDefinition</name>
   </types>
   <version>XX.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

