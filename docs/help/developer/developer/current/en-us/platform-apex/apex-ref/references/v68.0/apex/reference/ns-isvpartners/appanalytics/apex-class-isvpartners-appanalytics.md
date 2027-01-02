---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad8a85530d684c0ff17e226784a5bae8a805ef285b0f6c5e4f0dd8875072b3c1
title: AppAnalytics Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-isvpartners/appanalytics/apex-class-isvpartners-appanalytics.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-isvpartners-appanalytics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 909e0be42408827e8d7e1eadade348dc633b17e66fdef06a939be08ccad1eb39
products:
  - Salesforce Platform
---

# AppAnalytics Class

Contains methods to help with AppExchange App Analytics use cases, such as minimizing subscriber attrition and obtaining product insights.

## Namespace

[IsvPartners](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-isvpartners.md)

## Usage

Use `AppAnalytics` and its methods to log App Analytics custom interactions.

## Example


```apex
public void submitClicked() {
        Id jobId = System.enqueueJob(new MyQueueable(colorValue));
        IsvPartners.AppAnalytics.logCustomInteraction(
             MyPageInteractions.SUBMIT_CLICKED, jobId);
}

```

-   **[AppAnalytics Methods](#appanalytics-methods)**  


## AppAnalytics Methods

These are methods for `AppAnalytics`.

-   **[logCustomInteraction(interactionLabel, interactionId)](#logcustominteractioninteractionlabel-interactionid)**  


    Logs the custom interaction using a label that you provide as an enum value and an interaction ID.

-   **[logCustomInteraction(interactionLabel, interactionUuid)](#logcustominteractioninteractionlabel-interactionuuid)**  


    Logs the custom interaction using a label that you provide as an enum value and an interaction ID that you provide as an Apex UUID.

-   **[logCustomInteraction(interactionLabel)](#logcustominteractioninteractionlabel)**  


    Logs the custom interaction using a label that you provide as an enum value.


### `logCustomInteraction(interactionLabel, interactionId)`

Logs the custom interaction using a label that you provide as an enum value and an interaction ID.

#### Signature

`public static void logCustomInteraction(Object interactionLabel, Id interactionId)`



#### Parameters

-   **_interactionLabel_**:

    Type:

    Object A value used to label the custom interaction. The value of _interactionLabel_ must be an enum with the same namespace as the code that calls the `logCustomInteraction` method.

-   **_interactionId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

    An Apex ID that is associated with the custom interaction. The `interactionId` that you provide is hashed and tokenized before it’s included in AppExchange App Analytics package usage logs.


#### Return Value

Type: Void

### `logCustomInteraction(interactionLabel, interactionUuid)`

Logs the custom interaction using a label that you provide as an enum value and an interaction ID that you provide as an Apex UUID.

#### Signature

`public static void logCustomInteraction(Object interactionLabel, System.UUID interactionUuid)`



#### Parameters

-   **_interactionLabel_**:

    Type:

    Object A value used to label the custom interaction. The value of _interactionLabel_ must be an enum with the same namespace as the code that calls the `logCustomInteraction` method.

-   **_interactionUuid_**:

    Type: System.UUID

    An Apex UUID that is associated with the custom interaction. The `interactionId` that you provide is hashed and tokenized before being included in AppExchange App Analytics package usage logs.


#### Return Value

Type: Void

### `logCustomInteraction(interactionLabel)`

Logs the custom interaction using a label that you provide as an enum value.

#### Signature

`public static void logCustomInteraction(Object interactionLabel)`



#### Parameters

-   **_interactionLabel_**:

    Type:

    Object A value used to label the custom interaction. The value of _interactionLabel_ must be an enum with the same namespace as the code that calls the `logCustomInteraction` method.


#### Return Value

Type: Void

