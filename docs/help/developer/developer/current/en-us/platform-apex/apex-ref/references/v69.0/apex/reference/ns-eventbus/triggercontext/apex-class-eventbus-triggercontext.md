---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 744b4b6031a180e68a4cf64e1aa09e6b66f069f626a4369f4f5d41ee31553c5f
title: TriggerContext Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-eventbus/triggercontext/apex-class-eventbus-triggercontext.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-eventbus-triggercontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e483f36f875b133fb0a004b6f9b750cd589ea65b63401d3b61bfefbc94418fc
products:
  - Salesforce Platform
---

# TriggerContext Class

Provides information about the platform event or change event trigger that’s currently executing, such as how many times the trigger was retried due to the `EventBus.RetryableException`. Also, provides a method to resume trigger executions.

## Namespace

[EventBus](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-eventbus.md)

-   **[TriggerContext Properties](#triggercontext-properties)**  

-   **[TriggerContext Methods](#triggercontext-methods)**  


## TriggerContext Properties

The following are properties for `TriggerContext`.

-   **[lastError](#lasterror)**  


    Read-only. The error message that the last thrown `EventBus.RetryableException` contains.

-   **[retries](#retries)**  


    Read-only. The number of times the trigger was retried due to throwing the `EventBus.RetryableException`.


### lastError

Read-only. The error message that the last thrown `EventBus.RetryableException` contains.

#### Signature

`public String lastError {get;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Usage

The error message that this property returns is the message that was passed in when creating the `EventBus.RetryableException` exception, as follows.


```apex
throw new EventBus.RetryableException(
             'Condition is not met, so retrying the trigger again.');
```

### retries

Read-only. The number of times the trigger was retried due to throwing the `EventBus.RetryableException`.

#### Signature

`public Integer retries {get;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

## TriggerContext Methods

The following are methods for `TriggerContext`.

-   **[currentContext()](#currentcontext)**  


    Returns an instance of the `EventBus.TriggerContext` class containing information about the currently executing trigger.

-   **[getResumeCheckpoint()](#getresumecheckpoint)**  


    Returns the replay ID that was set by `setResumeCheckpoint()`. The returned value is the replay ID of the event message after which trigger processing resumes in a new trigger invocation.

-   **[setResumeCheckpoint(resumeReplayId)](#setresumecheckpointresumereplayid)**  


    Sets a checkpoint in the event stream where the platform event trigger resumes execution in a new invocation. Use this method to recover from limit and uncaught exceptions, or to control the number of events processed in one trigger execution. When calling this method, pass in the replay ID of the last successfully processed event message. When the trigger stops execution before all events in `Trigger.New` are processed, either because of an uncaught exception or intentionally, the trigger is invoked again. The new execution starts with the event message in the stream after the one with the checkpointed Replay ID.


### currentContext()

Returns an instance of the `EventBus.TriggerContext` class containing information about the currently executing trigger.

#### Signature

`public static eventbus.TriggerContext currentContext()`



#### Return Value

Type: [EventBus.TriggerContext](#triggercontext-class)

Information about the currently executing trigger.

### getResumeCheckpoint()

Returns the replay ID that was set by `setResumeCheckpoint()`. The returned value is the replay ID of the event message after which trigger processing resumes in a new trigger invocation.

#### Signature

`public String getResumeCheckpoint()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### setResumeCheckpoint(resumeReplayId)

Sets a checkpoint in the event stream where the platform event trigger resumes execution in a new invocation. Use this method to recover from limit and uncaught exceptions, or to control the number of events processed in one trigger execution. When calling this method, pass in the replay ID of the last successfully processed event message. When the trigger stops execution before all events in `Trigger.New` are processed, either because of an uncaught exception or intentionally, the trigger is invoked again. The new execution starts with the event message in the stream after the one with the checkpointed Replay ID.

#### Signature

`public void setResumeCheckpoint(String resumeReplayId)`



#### Parameters

-   **_resumeReplayId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The replay ID of the last successfully processed platform event message, after which to resume processing in a new trigger execution context.


#### Return Value

Type: void

#### Usage

The method throws an `EventBus.InvalidReplayIdException` if the supplied Replay ID is not valid—the replay ID is not in the current trigger batch of events, in the `Trigger.new` list.

#### Example

This snippet shows how to call the method and pass in the replayId property of an event instance.


```apex
EventBus.TriggerContext.currentContext().setResumeCheckpoint(event.replayId);
```

