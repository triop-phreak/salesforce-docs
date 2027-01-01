---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6fc967afbdb49470db4c429c3a343d0da28020967a876b6ff964b72b10c8392
title: Retry Long-Lived RPC Calls After an Error Occurs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/event-bus/pub-sub-api/guides/retry-rpc-calls.md
canonical_url: https://developer.salesforce.com/docs/platform/pub-sub-api/guide/retry-rpc-calls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac21f556986d1d1e61fb04c051b0f8f54271ea1a4966f8148349fbc9d779d67d
products:
  - Salesforce Platform
---
# Retry Long-Lived RPC Calls After an Error Occurs

When an error occurs, a long-lived RPC call, including `PublishStream`, `Subscribe`, and `ManagedSubscribe (beta)`, stops running and the Pub/Sub API service closes the streaming connection. To create a new streaming connection, you must retry the RPC call. How you retry the long-lived RPC call depends on the error received in the gRPC [StatusRuntimeException](https://grpc.github.io/grpc-java/javadoc/io/grpc/StatusRuntimeException.html), which you can catch in your client.

**tip:** Because errors are sometimes transient and can go away after a period of time, we recommend that you limit the number of retry attempts and that you retry the RPC calls with exponential backoff. Increasing the time between calls ensures that you don’t keep receiving the same error and exhaust all your retry attempts.

To inspect a Pub/Sub API error code value, get the gRPC [StatusRuntimeException](https://grpc.github.io/grpc-java/javadoc/io/grpc/StatusRuntimeException.html) Trailers section of the exception by calling [getTrailers()](https://grpc.github.io/grpc-java/javadoc/io/grpc/StatusRuntimeException.html#getTrailers()) on the exception. The Pub/Sub API error code provides information about the cause of the failure. For a list of error codes, see [Error Codes](https://developer.salesforce.com/docs/platform/pub-sub-api/guide/handling-errors.md#error-codes). For example, the error code in this example is `sfdc.platform.eventbus.grpc.subscription.fetch.replayid.corrupted`. It means that the specified Replay ID value is invalid. One possible cause is that it’s an old Replay ID outside the 72-hour retention period.

```
=== GRPC Exception ===
io.grpc.StatusRuntimeException: INVALID_ARGUMENT: The Replay ID validation failed. Ensure that the Replay ID is valid. rpcId: 2f6b4cee-3525-49d1-8fdb-0bd3d662062f
=== Trailers ===
[Trailer] = content-type [Value] = application/grpc
[Trailer] = rpc-id [Value] = 2f6b4cee-3525-49d1-8fdb-0bd3d662062f
[Trailer] = error-code [Value] = sfdc.platform.eventbus.grpc.subscription.fetch.replayid.corrupted
[Trailer] = type [Value] = Subscribe
```

## How to Retry the Subscribe RPC Method

To retry the [Subscribe RPC Method](https://developer.salesforce.com/docs/platform/pub-sub-api/references/methods/subscribe-rpc.html) after an error occurs, use a `ReplayPreset` option to specify from which position in the event bus to resubscribe depending on the error received.

Here are examples of how to retry the `Subscribe` call based on the error code.

- If a temporary server error is returned, retry the `Subscribe` call with the `CUSTOM` `ReplayPreset` enum value. Pass in the Replay ID value that you saved from the last processed event to receive events after the one that the client last processed. The subscription resumes from where it left off, after that event with the specified Replay ID.
- If the Replay ID that you passed in with the `CUSTOM ReplayPreset` enum value is corrupted, retry the `Subscribe` call with the `LATEST ReplayPreset` enum value to receive new events only, or use the `EARLIEST` option to receive all events that are stored. Because it can slow down performance when a large volume of events is stored in the event bus, use the `EARLIEST` option sparingly.
- If you aren’t interested in the events that were missed during client shutdown, retry the `Subscribe` call by using the `LATEST ReplayPreset` enum value to get new events.

For more details about the `Subscribe` call options in the `ReplayPreset` enum value, see [Replaying an Event Stream](https://developer.salesforce.com/docs/platform/pub-sub-api/references/methods/subscribe-rpc.html#replaying-an-event-stream).

### Example

This code snippet shows how to get the error code from the trailers portion of StatusRuntimeException. It then checks for some common error codes and follows a strategy to determine which point in the stream to resubscribe from. This example uses a scheduler to schedule the `Subscribe` RPC call after a delay, if necessary. The implementation of the scheduler isn’t shown in this example.

```
public static String ERROR_REPLAY_ID_VALIDATION_FAILED = "fetch.replayid.validation.failed";
public static String ERROR_REPLAY_ID_INVALID = "fetch.replayid.corrupted";
public static String ERROR_SERVICE_UNAVAILABLE = "service.unavailable";

// ...

@Override
public void onError(Throwable t) {
    printStatusRuntimeException("Error during Subscribe", (Exception) t);
    logger.info("Retries remaining: " + retriesLeft.get());
    if (retriesLeft.get() == 0) {
        logger.info("Exhausted all retries. Closing Subscription.");
        isActive.set(false);
    } else {
        retriesLeft.decrementAndGet();
        Metadata trailers = ((StatusRuntimeException)t).getTrailers() != null ? ((StatusRuntimeException)t).getTrailers() : null;
        String errorCode = (trailers != null && trailers.get(Metadata.Key.of("error-code", Metadata.ASCII_STRING_MARSHALLER)) != null) ?
                trailers.get(Metadata.Key.of("error-code", Metadata.ASCII_STRING_MARSHALLER)) : null;

        // Closing the old stream for sanity
        serverStream.onCompleted();

        ReplayPreset retryReplayPreset = ReplayPreset.LATEST;
        ByteString retryReplayId = null;
        long retryDelay = getBackoffWaitTime();

        // Retry strategies that can be implemented based on the error type.
        if(errorCode != null && !errorCode.isEmpty()) {
            if (errorCode.contains(ERROR_SERVICE_UNAVAILABLE)) {
                logger.info("Service currently unavailable. Trying again with stored Replay.");
                retryDelay = SERVICE_UNAVAILABLE_WAIT_BEFORE_RETRY_SECONDS * 1000;
                retryReplayPreset = ReplayPreset.CUSTOM;
                retryReplayId = getStoredReplay();
            } else if (errorCode.contains(ERROR_REPLAY_ID_VALIDATION_FAILED) || errorCode.contains(ERROR_REPLAY_ID_INVALID)) {
                logger.info("Invalid or no replayId provided in FetchRequest for CUSTOM Replay. Trying again with EARLIEST Replay.");
                retryReplayPreset = ReplayPreset.EARLIEST;
            } else {
                logger.info("Retrying with LATEST Replay.");
            }
        } else {
            logger.info("Unknown error. Retrying with LATEST Replay.");
        }
        logger.info(String.format("Retrying in %s ms.", retryDelay));
        retryScheduler.schedule(new RetryRequestSender(retryReplayPreset, retryReplayId), retryDelay, TimeUnit.MILLISECONDS);
    }
}
```

## How to Retry the ManagedSubscribe RPC Method (Beta)

The process of retrying the [ManagedSubscribe RPC Method (Beta)](https://developer.salesforce.com/docs/platform/pub-sub-api/references/methods/managedsubscribe-rpc.html) is simpler than retrying the `Subscribe` RPC method. If a client retries the `ManagedSubscribe` call after sending commit requests to store the Replay ID of a processed event on the server, the subscription resumes after the event with the committed Replay ID. The client doesn’t manage the Replay ID’s storage.

Also, the `ManagedSubscribe` RPC method uses event replay options that you set in the ManagedEventSubscription metadata by using Metadata API or Tooling API. These replay options are used if no Replay ID was committed or the committed Replay ID is invalid.

- If no Replay ID was committed on the server and you retry the `ManagedSubscribe` call, the subscription restarts from the value specified in the `defaultReplay` field of ManagedEventSubscription. If `defaultReplay` is set to `LATEST`, the subscription receives new events only. If `defaultReplay` is set to `EARLIEST`, the subscription starts from the earliest events stored in the event bus.
- If the committed Replay ID is invalid and you retry the `ManagedSubscribe` call, the subscription restarts from the value specified in the `errorRecoveryReplay` field of ManagedEventSubscription. If `errorRecoveryReplay` is set to `LATEST`, the subscription receives new events only. If `errorRecoveryReplay` is set to `EARLIEST`, the subscription starts from the earliest events stored in the event bus.

For more information, see [ManagedEventSubscription (Beta)](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_managedeventsubscription.htm) in the _Metadata API Developer Guide_.

## How to Retry Publishing Failed Events

The [PublishStream RPC Method](https://developer.salesforce.com/docs/platform/pub-sub-api/references/methods/publishstream-rpc.html) uses bidirectional streaming. It can send a stream of publish requests while receiving a stream of publish responses from the server. The server returns a PublishResponse for each PublishRequest when publishing is complete for a batch of events. A PublishResponse contains a list of PublishResult objects, each containing the publishing result for one event.

To preserve the order of event batches, wait for the PublishResponse to be received for a published batch of events before sending a new PublishRequest for a new batch. Be aware that this method can slow down the speed of your publishing process.

1. Publish a batch of events in PublishRequest, and then wait for the PublishResponse to be returned before sending a new PublishRequest.
2. In PublishResponse, inspect each PublishResult for each event.
3. If a PublishResult has an error for one or more events, republish the events.
4. Repeat this process to publish a new batch of events, and then inspect new publish results.

If the order of event batches isn’t important, you can inspect the publish results in each PublishResponse as it’s received. Then republish failed events whose PublishResult contains an error. However, this method can cause one batch to finish publishing before you republish a failed batch of events.

### Correlating Publish Results with Published Events

To determine which PublishResult corresponds to which event published, correlate the failed publish result with the event ID (`ProducerEvent.Id`) by using the `correlationKey` field that’s returned in PublishResult, which is part of PublishResponse. The `correlationKey` is set to the value that you set in `ProducerEvent.id` in PublishRequest when you publish the event. To identify the event published, match `PublishResult.correlationKey` with `ProducerEvent.id` (the event ID). You can then republish the event. It’s advisable to limit the number of retries so that your publish calls don’t execute too many times in case the publishing keeps failing.

To view the messages and fields of the pub-sub-api service, see [pubsub_api.proto](https://github.com/forcedotcom/pub-sub-api/blob/main/java/src/main/proto/pubsub_api.proto) in GitHub. For more information about the correlation key, see [Identify an Event with ProducerEvent.id and PublishResponse.correlationKey](https://developer.salesforce.com/docs/platform/pub-sub-api/references/methods/publishstream-rpc.html#identify-an-event-with-producereventid-and-publishresponsecorrelationkey).

### Example

This code snippet shows how to retry publishing failed events. It limits the retries up to a certain number set in the constant `MAX_NUM_OF_RETRIES_PER_BATCH` value. The example uses a private helper method, `validatePublishResponse()`, to get a list of PublishResults that have errors (`PublishResult.error` is true), which represents the failed events. Next, it gets the correlation key from each PublishResult and matches it to a ProducerEvent ID by using a map holding correlation keys and ProducerEvents. Finally, it retries publishing the failed events.

```
while (true) {
    batchCount++;
    logger.info("publishing " + NUM_EVENTS_PER_BATCH + " events for batch " + batchCount);

    // Assume that each event will have a unique ID (i.e., correlationKey) assigned to it.
    // Store the corresponding ProducerEvent so that we can look up specific events by
    // correlationKey when a partial publish failure occurs.
    Map<String, ProducerEvent> eventsByCorrelationKey = new HashMap<>(NUM_EVENTS_PER_BATCH);
    for (int i = 0; i < NUM_EVENTS_PER_BATCH; i++) {
        ProducerEvent producerEvent = generateProducerEvent(i);
        eventsByCorrelationKey.put(producerEvent.getId(), producerEvent);
    }

    PublishRequest publishRequest = PublishRequest.newBuilder().setTopicName(busTopicName)
            .addAllEvents(eventsByCorrelationKey.values()).build();

    // Publish batch of events.
    requestObserver.onNext(publishRequest);

    // Get the failed publishing results by using a helper method, validatePublishResponse()
    List<PublishResult> failedEvents = validatePublishResponse(
        errorStatuses, batchFinishedLatchRef.get(),
        eventsByCorrelationKey.size(), publishResponses, batchCount);

    // Loop to retry any failed events
    for (int i = 1; i < MAX_NUM_OF_RETRIES_PER_BATCH + 1; i++) {
        if (failedEvents == null || failedEvents.size() == 0) {
            break;
        }

        logger.info("retry attempt " + i + ": retrying " + failedEvents.size() +
            " event(s) from batch " + batchCount);

        batchFinishedLatchRef.set(new CountDownLatch(1));

        // Use the correlationKey provided in each PublishResult to look up the original
        // corresponding ProducerEvent
        List<ProducerEvent> eventsToRetry = Lists.newArrayListWithExpectedSize(failedEvents.size());
        for (int j = 0; j < failedEvents.size(); j++) {
            String correlationKey = failedEvents.get(j).getCorrelationKey();
            ProducerEvent producerEvent = eventsByCorrelationKey.get(correlationKey);
            eventsToRetry.add(j, producerEvent);
        }

        // Create a retry PublishRequest that contains all events that must be retried
        PublishRequest retryPublishRequest = PublishRequest.newBuilder().setTopicName(busTopicName)
                .addAllEvents(eventsToRetry).build();

        // Retry publishing of the failed events
        requestObserver.onNext(retryPublishRequest);

        failedEvents = validatePublishResponse(errorStatuses, batchFinishedLatchRef.get(), eventsToRetry.size(),
                publishResponses, batchCount);
    }
```

**note:** The process of republishing failed events with the unary [Publish RPC Method](https://developer.salesforce.com/docs/platform/pub-sub-api/references/methods/publish-rpc.html) is similar to that of the `PublishStream` RPC. You can correlate events with a PublishResult by using the correlation key. The only difference between the two RPCs is that `Publish` RPC has no long-lived connection and the call ends after it executes.
