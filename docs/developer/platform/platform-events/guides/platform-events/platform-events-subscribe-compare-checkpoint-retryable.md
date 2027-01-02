---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ffdcddd79e83037d1dfb14507ffb694a8ad7f24291bc7116beccc9b7d2a7ac51
title: Comparing setResumeCheckpoint() and EventBus.RetryableException
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-subscribe-compare-checkpoint-retryable.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe-compare-checkpoint-retryable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a394ff3318decb76f74b9b995d56329c675d113d3a1791c6f4306d5487eb774f
products:
  - Salesforce Platform
---

# Comparing setResumeCheckpoint() and EventBus.RetryableException

Determine which method is most suitable for resuming a platform event trigger.

|`setResumeCheckpoint()` Method|`EventBus.RetryableException`|
|------------------------------|-----------------------------|
|Use `setResumeCheckpoint()` when the trigger has processed event messages successfully before an unhandled exception occurs, such as a limit exception. After the exception, the trigger resumes after the last checkpointed event message.|Throw the `EventBus.RetryableException` to reprocess events when you expect an external condition to change or a transient error to go away.|
|Trigger execution continues after `setResumeCheckpoint()`.|Trigger execution halts after the `EventBus.RetryableException` is thrown.|
|DML operations performed are committed.|DML operations performed before the exception is thrown are rolled back and not committed.|
|When the trigger fires again, only the event messages after the one with the specified replay ID are resent, in addition to any new event messages.|When the trigger fires again, all event messages from the previous batch are resent in the new batch, in addition to any new event messages.|
|These `TriggerContext` properties don’t apply and aren’t populated: `retries` and `lastError`.|These `TriggerContext` properties are populated: `retries` and `lastError`.|
|No limit on how many times you can set a checkpoint with `setResumeCheckpoint()` and how many times the trigger can resume from the checkpoint after an unhandled exception occurs.|You can retry the trigger nine times after its initial run by throwing `EventBus.RetryableException`.|

To use both `setResumeCheckpoint()` and `EventBus.RetryableException`, follow the platform event trigger template shown in the Use a Platform Event Trigger Template section of the [Apply Best Practices for Writing Platform Event Triggers](https://trailhead.salesforce.com/content/learn/modules/platform-events-debugging/apply-best-practices-writing-platform-triggers) Trailhead. Other use cases that use both together are not supported.

