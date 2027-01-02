---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7478c86d15bcacc34a6a733e8a31f155f5eac74b4df46b73ffac54656b0b09c5
title: EventBus Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/eventbus/apex-class-system-eventbus.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-eventbus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a29dcd7f747064b05880fa814aa830631a169908fa42a2bd6ebfd80062cd93ab
products:
  - Salesforce Platform
---

# EventBus Class

Contains methods for publishing platform events.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

-   **[EventBus Methods](#eventbus-methods)**  


**See Also**  


-   [*Platform Events Developer Guide*: Publishing Platform Events](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_publish.htm)

## EventBus Methods

The following are methods for `EventBus`. All methods are static.

-   **[getOperationId(result)](#getoperationidresult)**  


    Returns the event UUID, which identifies a published event message.

-   **[publish(event)](#publishevent)**  


    Publishes the given platform event.

-   **[publish(events)](#publishevents)**  


    Publishes the given list of platform events.

-   **[publish(event, callback)](#publishevent-callback)**  


    Publishes the given platform event using the specified callback. To track asynchronous publish failures, you can implement an Apex publish callback.

-   **[publish(events, callback)](#publishevents-callback)**  


    Publishes the given list of platform events using the specified callback. To track asynchronous publish failures, you can implement an Apex publish callback.

-   **[publishWithAccessLevel(event, accesslevel)](#publishwithaccesslevelevent-accesslevel)**  


    Publishes the given platform event.

-   **[publishWithAccessLevel(events, accesslevel)](#publishwithaccesslevelevents-accesslevel)**  


    Publishes the given list of platform events.

-   **[publishWithAcessLevel(event, callback, accesslevel)](#publishwithacesslevelevent-callback-accesslevel)**  


    Publishes the given platform event using the specified callback. To track asynchronous publish failures, you can implement an Apex publish callback.

-   **[publishWithAccessLevel(events, callback, accesslevel)](#publishwithaccesslevelevents-callback-accesslevel)**  


    Publishes the given list of platform events using the specified callback. To track asynchronous publish failures, you can implement an Apex publish callback.


### getOperationId(result)

Returns the event UUID, which identifies a published event message.

#### Signature

`public static String getOperationId(Object result)`



#### Parameters

-   **_result_**: Type: Object The SaveResult that is returned by the `EventBus.publish` call.

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

-   If the event publish request fails to be enqueued in Salesforce, and `EventBus.publish` returns a synchronous error, `getOperationId` returns null. Also in this case, `getOperationId` returns null even when the event was created using the [newSObject(recordTypeId, loadDefaults)](https://developer.salesforce.com/docs/platform/apex-ref/ns-schema/sobjecttype/apex-class-schema-sobjecttype.md#newsobjectrecordtypeid-loaddefaults) method and contains a prepopulated UUID.

### publish(event)

Publishes the given platform event.

#### Signature

`public static Database.SaveResult publish(SObject event)`



#### Parameters

-   **_event_**: Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class) An instance of a platform event. For example, an instance of _MyEvent__e_. You must first define your platform event object in your org.

#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

The result of publishing the given event. `Database.SaveResult` contains information about whether the operation was successful and the errors encountered. If the `isSuccess()` method returns `true`, the publish request is queued in Salesforce and the event message is published asynchronously. For more information, see [High-Volume Platform Event Persistence](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_considerations.htm#pe_async_publish_errors). If `isSuccess()` returns `false`, the event publish operation resulted in errors, which are returned in the `Database.Error` object. This method doesn’t throw an exception due to an unsuccessful publish operation.

`Database.SaveResult` also contains the `Id` system field. The `Id` field value isn’t included in the event message delivered to subscribers. It isn’t used to identify an event message, and isn’t always unique.

This method returns a `System.UnexpectedException` if you attempt to publish an `SObject` that represents an object that isn’t a platform event.

#### Usage

-   The platform event message is published either immediately or after a transaction is committed, depending on the publish behavior you set in the platform event definition. For more information, see [Platform Event Fields](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_define_ui.htm) in the *[Platform Events Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm)*.
-   Apex governor limits apply. For events configured with the **Publish After Commit** behavior, each method execution is counted as one DML statement against the Apex DML statement limit. You can check limit usage using the [`Limits.getDMLStatements()`](https://developer.salesforce.com/docs/platform/apex-ref/references/limits/apex-methods-system-limits.md#getdmlstatements) method. For events configured with the **Publish Immediately** behavior, each method execution is counted against a separate event publishing limit of 150 `EventBus.publish()` calls. You can check limit usage using the [`Limits.getPublishImmediateDML()`](https://developer.salesforce.com/docs/platform/apex-ref/references/limits/apex-methods-system-limits.md#getpublishimmediatedml) method.
-   Prior to API version 67.0, this method ran with `AccessLevel.SYSTEM_MODE` access. Starting with API version 67.0, it runs with `AccessLevel.USER_MODE` access. The user will be the automated process user unless you set a user using the PlatformEventSubscriberConfig.

### publish(events)

Publishes the given list of platform events.

#### Signature

`public static List<Database.SaveResult> publish(List<SObject> events)`



#### Parameters

-   **_events_**: Type: List\<[sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)\> A list of platform event instances. For example, a list of _MyEvent__e_ objects. You must first define your platform event object in your Salesforce org.

#### Return Value

Type: List\<[Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)>

A list of results, each corresponding to the result of publishing one event. For each event, `Database.SaveResult` contains information about whether the operation was successful and the errors encountered. If the `isSuccess()` method returns `true`, the publish request is queued in Salesforce and the event message is published asynchronously. For more information, see [High-Volume Platform Event Persistence](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_considerations.htm#pe_async_publish_errors). If `isSuccess()` returns `false`, the event publish operation resulted in errors, which are returned in the `Database.Error` object. `EventBus.publish()` can publish some passed-in events, even when other events can’t be published due to errors. The `EventBus.publish()` method doesn’t throw exceptions caused by an unsuccessful publish operation. It’s similar in behavior to the Apex `Database.insert` method when called with the partial success option.

`Database.SaveResult` also contains the `Id` system field. The `Id` field value isn’t included in the event message delivered to subscribers. It isn’t used to identify an event message, and isn’t always unique.

If an empty list is passed in for the _events_ parameter, no event is published, and an empty `List<Database.SaveResult>` is returned.

This method returns a `System.UnexpectedException` if you attempt to publish a list of type `List<SObject>` that contains objects that aren’t platform events.

#### Usage

-   The platform event message is published either immediately or after a transaction is committed, depending on the publish behavior you set in the platform event definition. For more information, see [Platform Event Fields](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_define_ui.htm) in the *[Platform Events Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm)*.
-   Apex governor limits apply. For events configured with the **Publish After Commit** behavior, each method execution is counted as one DML statement against the Apex DML statement limit. You can check limit usage using the [`Limits.getDMLStatements()`](https://developer.salesforce.com/docs/platform/apex-ref/references/limits/apex-methods-system-limits.md#getdmlstatements) method. For events configured with the **Publish Immediately** behavior, each method execution is counted against a separate event publishing limit of 150 `EventBus.publish()` calls. You can check limit usage using the [`Limits.getPublishImmediateDML()`](https://developer.salesforce.com/docs/platform/apex-ref/references/limits/apex-methods-system-limits.md#getpublishimmediatedml) method.
-   Prior to API version 67.0, this method ran with `AccessLevel.SYSTEM_MODE` access. Starting with API version 67.0, it runs with `AccessLevel.USER_MODE` access. The user will be the automated process user unless you set a user using the PlatformEventSubscriberConfig.

### `publish(event, callback)`

Publishes the given platform event using the specified callback. To track asynchronous publish failures, you can implement an Apex publish callback.

#### Signature

`public static Database.SaveResult publish(SObject event, Object callback)`



#### Parameters

-   **_event_**: Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class) An instance of a platform event. For example, an instance of _MyEvent__e_. You must first define your platform event object in your Salesforce org.
-   **_callback_**: Type: Object An Apex class that implements the [EventPublishFailureCallback Interface](https://developer.salesforce.com/docs/platform/apex-ref/ns-eventbus/eventpublishfailurecallback/apex-interface-eventbus-eventpublishfailurecallback.md#eventpublishfailurecallback-interface) or [EventPublishSuccessCallback Interface](https://developer.salesforce.com/docs/platform/apex-ref/ns-eventbus/eventpublishsuccesscallback/apex-interface-eventbus-eventpublishsuccesscallback.md#eventpublishsuccesscallback-interface).

#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

The result of publishing the given event. `Database.SaveResult` contains information about whether the operation was successful and the errors encountered. If the `isSuccess()` method returns `true`, the publish request is queued in Salesforce and the event message is published asynchronously. For more information, see [High-Volume Platform Event Persistence](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_considerations.htm#pe_async_publish_errors). If `isSuccess()` returns `false`, the event publish operation resulted in errors, which are returned in the `Database.Error` object. This method doesn’t throw an exception due to an unsuccessful publish operation.

This method returns a `System.UnexpectedException` if you attempt to publish an `SObject` that represents an object that isn’t a platform event.

#### Usage

-   Use this method with Apex publish callbacks. For more information, see [Get the Result of Asynchronous Platform Event Publishing with Apex Publish Callbacks](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_publish_callbacks.htm) in the *Platform Events Developer Guide*.
-   The platform event message is published either immediately or after a transaction is committed, depending on the publish behavior you set in the platform event definition. For more information, see [Platform Event Fields](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_define_ui.htm) in the *[Platform Events Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm)*.
-   Apex governor limits apply. For events configured with the **Publish After Commit** behavior, each method execution is counted as one DML statement against the Apex DML statement limit. You can check limit usage using the [`Limits.getDMLStatements()`](https://developer.salesforce.com/docs/platform/apex-ref/references/limits/apex-methods-system-limits.md#getdmlstatements) method. For events configured with the **Publish Immediately** behavior, each method execution is counted against a separate event publishing limit of 150 `EventBus.publish()` calls. You can check limit usage using the [`Limits.getPublishImmediateDML()`](https://developer.salesforce.com/docs/platform/apex-ref/references/limits/apex-methods-system-limits.md#getpublishimmediatedml) method.
-   Prior to API version 67.0, this method ran with `AccessLevel.SYSTEM_MODE` access. Starting with API version 67.0, it runs with `AccessLevel.USER_MODE` access. The user will be the automated process user unless you set a user using the PlatformEventSubscriberConfig.

### `publish(events, callback)`

Publishes the given list of platform events using the specified callback. To track asynchronous publish failures, you can implement an Apex publish callback.

#### Signature

`public static List<Database.SaveResult> publish(List<SObject> sobjects, Object callback)`



#### Parameters

-   **_sobjects_**: Type: List\<[SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)\> A list of platform event instances. For example, a list of _MyEvent__e_ objects. You must first define your platform event object in your Salesforce org.
-   **_callback_**: Type: Object An Apex class that implements the [EventPublishFailureCallback Interface](https://developer.salesforce.com/docs/platform/apex-ref/ns-eventbus/eventpublishfailurecallback/apex-interface-eventbus-eventpublishfailurecallback.md#eventpublishfailurecallback-interface) or [EventPublishSuccessCallback Interface](https://developer.salesforce.com/docs/platform/apex-ref/ns-eventbus/eventpublishsuccesscallback/apex-interface-eventbus-eventpublishsuccesscallback.md#eventpublishsuccesscallback-interface).

#### Return Value

Type: List\<[Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)>

A list of results, each corresponding to the result of publishing one event. For each event, `Database.SaveResult` contains information about whether the operation was successful and the errors encountered. If the `isSuccess()` method returns `true`, the publish request is queued in Salesforce and the event message is published asynchronously. For more information, see [High-Volume Platform Event Persistence](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_considerations.htm#pe_async_publish_errors). If `isSuccess()` returns `false`, the event publish operation resulted in errors, which are returned in the `Database.Error` object. `EventBus.publish()` can publish some passed-in events, even when other events can’t be published due to errors. The `EventBus.publish()` method doesn’t throw exceptions caused by an unsuccessful publish operation. It’s similar in behavior to the Apex `Database.insert` method when called with the partial success option.

If an empty list is passed in for the _events_ parameter, no event is published, and an empty `List<Database.SaveResult>` is returned.

This method returns a `System.UnexpectedException` if you attempt to publish a list of type `List<SObject>` that contains objects that aren’t platform events.

#### Usage

-   Use this method with Apex publish callbacks. For more information, see [Get the Result of Asynchronous Platform Event Publishing with Apex Publish Callbacks](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_publish_callbacks.htm) in the *Platform Events Developer Guide*.
-   The platform event message is published either immediately or after a transaction is committed, depending on the publish behavior you set in the platform event definition. For more information, see [Platform Event Fields](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_define_ui.htm) in the *[Platform Events Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm)*.
-   Apex governor limits apply. For events configured with the **Publish After Commit** behavior, each method execution is counted as one DML statement against the Apex DML statement limit. You can check limit usage using the [`Limits.getDMLStatements()`](https://developer.salesforce.com/docs/platform/apex-ref/references/limits/apex-methods-system-limits.md#getdmlstatements) method. For events configured with the **Publish Immediately** behavior, each method execution is counted against a separate event publishing limit of 150 `EventBus.publish()` calls. You can check limit usage using the [`Limits.getPublishImmediateDML()`](https://developer.salesforce.com/docs/platform/apex-ref/references/limits/apex-methods-system-limits.md#getpublishimmediatedml) method.
-   Prior to API version 67.0, this method ran with `AccessLevel.SYSTEM_MODE` access. Starting with API version 67.0, it runs with `AccessLevel.USER_MODE` access. The user will be the automated process user unless you set a user using the PlatformEventSubscriberConfig.

### `publishWithAccessLevel(event, accesslevel)`

Publishes the given platform event.

#### Signature

`public static Database.SaveResult publishWithAccessLevel(SObject event, AccessLevel accesslevel)`

#### Parameters

-   **_event_**: Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class) An instance of a platform event. For example, an instance of _MyEvent__e_. You must first define your platform event object in your org.
-   **_accesslevel_**: Type: [AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class) Either `AccessLevel.SYSTEM_MODE` or `AccessLevel.USER_MODE`. Can't be null. The user is the automated process user unless a user is set using the PlatformEventSubscriberConfig.

#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

The result of publishing the given event. `Database.SaveResult` contains information about whether the operation was successful and the errors encountered. If the `isSuccess()` method returns `true`, the publish request is queued in Salesforce and the event message is published asynchronously. For more information, see [High-Volume Platform Event Persistence](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_considerations.htm#pe_async_publish_errors). If `isSuccess()` returns `false`, the event publish operation resulted in errors, which are returned in the `Database.Error` object. This method doesn’t throw an exception due to an unsuccessful publish operation.

`Database.SaveResult` also contains the `Id` system field. The `Id` field value isn’t included in the event message delivered to subscribers. It isn’t used to identify an event message, and isn’t always unique.

This method returns a `System.UnexpectedException` if you attempt to publish an `SObject` that represents an object that isn’t a platform event.

#### Usage

-   The platform event message is published either immediately or after a transaction is committed, depending on the publish behavior you set in the platform event definition. For more information, see [Platform Event Fields](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_define_ui.htm) in the [Platform Events Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm).
-   Apex governor limits apply. For events configured with the **Publish After Commit** behavior, each method execution is counted as one DML statement against the Apex DML statement limit. You can check limit usage using the [`Limits.getDMLStatements()`](https://developer.salesforce.com/docs/platform/apex-ref/references/limits/apex-methods-system-limits.md#getdmlstatements) method. For events configured with the **Publish Immediately** behavior, each method execution is counted against a separate event publishing limit of 150 `EventBus.publish()` calls. You can check limit usage using the [`Limits.getPublishImmediateDML()`](https://developer.salesforce.com/docs/platform/apex-ref/references/limits/apex-methods-system-limits.md#getpublishimmediatedml) method.

### `publishWithAccessLevel(events, accesslevel)`

Publishes the given list of platform events.

#### Signature

`public static List<Database.SaveResult> publishWithAccessLevel(List<SObject> events, AccessLevel accesslevel)`

#### Parameters

-   **_events_**: Type: List\<[sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)\> A list of platform event instances. For example, a list of _MyEvent__e_ objects. You must first define your platform event object in your Salesforce org.
-   **_accesslevel_**: Type: [AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class) Either `AccessLevel.SYSTEM_MODE` or `AccessLevel.USER_MODE`. Can't be null. The user is the automated process user unless a user is set using the PlatformEventSubscriberConfig.

#### Return Value

Type: List\<[Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)>

A list of results, each corresponding to the result of publishing one event. For each event, `Database.SaveResult` contains information about whether the operation was successful and the errors encountered. If the `isSuccess()` method returns `true`, the publish request is queued in Salesforce and the event message is published asynchronously. For more information, see [High-Volume Platform Event Persistence](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_considerations.htm#pe_async_publish_errors). If `isSuccess()` returns `false`, the event publish operation resulted in errors, which are returned in the `Database.Error` object. `EventBus.publish()` can publish some passed-in events, even when other events can’t be published due to errors. The `EventBus.publish()` method doesn’t throw exceptions caused by an unsuccessful publish operation. It’s similar in behavior to the Apex `Database.insert` method when called with the partial success option.

`Database.SaveResult` also contains the `Id` system field. The `Id` field value isn’t included in the event message delivered to subscribers. It isn’t used to identify an event message, and isn’t always unique.

If an empty list is passed in for the _events_ parameter, no event is published, and an empty `List<Database.SaveResult>` is returned.

This method returns a `System.UnexpectedException` if you attempt to publish a list of type `List<SObject>` that contains objects that aren’t platform events.

#### Usage

-   The platform event message is published either immediately or after a transaction is committed, depending on the publish behavior you set in the platform event definition. For more information, see [Platform Event Fields](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_define_ui.htm) in the [Platform Events Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm).
-   Apex governor limits apply. For events configured with the **Publish After Commit** behavior, each method execution is counted as one DML statement against the Apex DML statement limit. You can check limit usage using the [`Limits.getDMLStatements()`](https://developer.salesforce.com/docs/platform/apex-ref/references/limits/apex-methods-system-limits.md#getdmlstatements) method. For events configured with the **Publish Immediately** behavior, each method execution is counted against a separate event publishing limit of 150 `EventBus.publish()` calls. You can check limit usage using the [`Limits.getPublishImmediateDML()`](https://developer.salesforce.com/docs/platform/apex-ref/references/limits/apex-methods-system-limits.md#getpublishimmediatedml) method.

### `publishWithAcessLevel(event, callback, accesslevel)`

Publishes the given platform event using the specified callback. To track asynchronous publish failures, you can implement an Apex publish callback.

#### Signature

`public static Database.SaveResult publishWithAccessLevel(SObject event, Object callback, AccessLevel accesslevel)`

#### Parameters

-   **_event_**: Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class) An instance of a platform event. For example, an instance of _MyEvent__e_. You must first define your platform event object in your Salesforce org.
-   **_callback_**: Type: Object An Apex class that implements the [EventPublishFailureCallback Interface](https://developer.salesforce.com/docs/platform/apex-ref/ns-eventbus/eventpublishfailurecallback/apex-interface-eventbus-eventpublishfailurecallback.md#eventpublishfailurecallback-interface) or [EventPublishSuccessCallback Interface](https://developer.salesforce.com/docs/platform/apex-ref/ns-eventbus/eventpublishsuccesscallback/apex-interface-eventbus-eventpublishsuccesscallback.md#eventpublishsuccesscallback-interface).
-   **_accesslevel_**: Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class) Either `AccessLevel.SYSTEM_MODE` or `AccessLevel.USER_MODE`. Can't be null. The user is the automated process user unless a user is set using the PlatformEventSubscriberConfig.

#### Return Value

Type: [Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)

The result of publishing the given event. `Database.SaveResult` contains information about whether the operation was successful and the errors encountered. If the `isSuccess()` method returns `true`, the publish request is queued in Salesforce and the event message is published asynchronously. For more information, see [High-Volume Platform Event Persistence](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_considerations.htm#pe_async_publish_errors). If `isSuccess()` returns `false`, the event publish operation resulted in errors, which are returned in the `Database.Error` object. This method doesn’t throw an exception due to an unsuccessful publish operation.

This method returns a `System.UnexpectedException` if you attempt to publish an `SObject` that represents an object that isn’t a platform event.

\\

#### Usage

-   Use this method with Apex publish callbacks. For more information, see [Get the Result of Asynchronous Platform Event Publishing with Apex Publish Callbacks](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_publish_callbacks.htm) in the *Platform Events Developer Guide*.
-   The platform event message is published either immediately or after a transaction is committed, depending on the publish behavior you set in the platform event definition. For more information, see [Platform Event Fields](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_define_ui.htm) in the [Platform Events Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm).
-   Apex governor limits apply. For events configured with the **Publish After Commit** behavior, each method execution is counted as one DML statement against the Apex DML statement limit. You can check limit usage using the [`Limits.getDMLStatements()`](https://developer.salesforce.com/docs/platform/apex-ref/references/limits/apex-methods-system-limits.md#getdmlstatements) method. For events configured with the **Publish Immediately** behavior, each method execution is counted against a separate event publishing limit of 150 `EventBus.publish()` calls. You can check limit usage using the [`Limits.getPublishImmediateDML()`](https://developer.salesforce.com/docs/platform/apex-ref/references/limits/apex-methods-system-limits.md#getpublishimmediatedml) method.

### `publishWithAccessLevel(events, callback, accesslevel)`

Publishes the given list of platform events using the specified callback. To track asynchronous publish failures, you can implement an Apex publish callback.

#### Signature

`public static List<Database.SaveResult> publishWithAccessLevel(List<SObject> sobjects, Object callback, AccessLevel accesslevel)`

#### Parameters

-   **_sobjects_**: Type: List\<[SObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)\> A list of platform event instances. For example, a list of _MyEvent__e_ objects. You must first define your platform event object in your Salesforce org.
-   **_callback_**: Type: Object An Apex class that implements the [EventPublishFailureCallback Interface](https://developer.salesforce.com/docs/platform/apex-ref/ns-eventbus/eventpublishfailurecallback/apex-interface-eventbus-eventpublishfailurecallback.md#eventpublishfailurecallback-interface) or [EventPublishSuccessCallback Interface](https://developer.salesforce.com/docs/platform/apex-ref/ns-eventbus/eventpublishsuccesscallback/apex-interface-eventbus-eventpublishsuccesscallback.md#eventpublishsuccesscallback-interface).
-   **_accesslevel_**: Type: [AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class) Either `AccessLevel.SYSTEM_MODE` or `AccessLevel.USER_MODE`. Can't be null. The user is the automated process user unless a user is set using the PlatformEventSubscriberConfig.

#### Return Value

Type: List\<[Database.SaveResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md#saveresult-class)>

A list of results, each corresponding to the result of publishing one event. For each event, `Database.SaveResult` contains information about whether the operation was successful and the errors encountered. If the `isSuccess()` method returns `true`, the publish request is queued in Salesforce and the event message is published asynchronously. For more information, see [High-Volume Platform Event Persistence](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_considerations.htm#pe_async_publish_errors). If `isSuccess()` returns `false`, the event publish operation resulted in errors, which are returned in the `Database.Error` object. `EventBus.publish()` can publish some passed-in events, even when other events can’t be published due to errors. The `EventBus.publish()` method doesn’t throw exceptions caused by an unsuccessful publish operation. It’s similar in behavior to the Apex `Database.insert` method when called with the partial success option.

If an empty list is passed in for the _events_ parameter, no event is published, and an empty `List<Database.SaveResult>` is returned.

This method returns a `System.UnexpectedException` if you attempt to publish a list of type `List<SObject>` that contains objects that aren’t platform events.

#### Usage

-   Use this method with Apex publish callbacks. For more information, see [Get the Result of Asynchronous Platform Event Publishing with Apex Publish Callbacks](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_publish_callbacks.htm) in the *Platform Events Developer Guide*.
-   The platform event message is published either immediately or after a transaction is committed, depending on the publish behavior you set in the platform event definition. For more information, see [Platform Event Fields](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_define_ui.htm) in the [Platform Events Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm).
-   Apex governor limits apply. For events configured with the **Publish After Commit** behavior, each method execution is counted as one DML statement against the Apex DML statement limit. You can check limit usage using the [`Limits.getDMLStatements()`](https://developer.salesforce.com/docs/platform/apex-ref/references/limits/apex-methods-system-limits.md#getdmlstatements) method. For events configured with the **Publish Immediately** behavior, each method execution is counted against a separate event publishing limit of 150 `EventBus.publish()` calls. You can check limit usage using the [`Limits.getPublishImmediateDML()`](https://developer.salesforce.com/docs/platform/apex-ref/references/limits/apex-methods-system-limits.md#getpublishimmediatedml) method.

