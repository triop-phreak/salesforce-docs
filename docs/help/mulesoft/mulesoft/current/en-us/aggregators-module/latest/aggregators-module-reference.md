---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f7f1083f692ea4e6d123b9696426b7cdaadff6ece9f0be79fbe0895e9f1764bb
title: Aggregators Module Reference 1.1
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/aggregators-module/latest/aggregators-module-reference.md
canonical_url: https://docs.mulesoft.com/aggregators-module/latest/aggregators-module-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 551e69730dd8ab1524d64b7ca878b4628756dc2ce09d9701c6bb4eb52b62d778
description: MuleSoft Documentation Site
products:
  - Aggregators Module
release: "1.1"
latest: true
---
---
product: Aggregators Module
version: 1.1
is-latest-version: true
---

# Aggregators Module Reference 1.1

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Release Notes:
[Aggregators Module Release Notes](https://docs.mulesoft.com/release-notes/connector/aggregators-module-release-notes)

An _aggregator scope_ is a component that receives some data, processes the data to extract some
value, and then adds that value to a list of aggregated elements. After that process is complete,
and depending on the aggregator scope configuration, a set of components in the flow processes the
list of elements.

Aggregators are pass-through routers. The same data that an aggregator scope receives is processed
by the components that follow the aggregator scope. The only modification is variable propagation if
any variables are set during the execution of any of the aggregation routes.

When an aggregator scope releases the stored values, a route component (**Incremental aggregation**
or **Aggregation complete**) processes the list of aggregated elements within the aggregator scope
itself or in another Mule flow, through an **Aggregator listener** source. The process depends on
the configuration of the aggregator scope used.

## Configurations

There is no global configuration for the Aggregator Module because the module uses scopes. Each type
of aggregator is a different scope that is configurable through its parameters. The following
parameters are common in each scope:

- Content

  The expression that defines what to aggregate. The result of the evaluation is the value stored in
  the aggregation. Because all data related to an aggregator scope is stored in an object store, the
  content value must be serializable. Otherwise, there the module might not work properly.

  > [!NOTE] Aggregators are not recommended for large payloads. Because the aggregator state is
  > stored in the object store and polled every second, large payloads can significantly increase
  > object store throughput consumption and impact performance.

- Object Store

  All information related to an aggregator is stored in an object store. The type of object store
  relates to the expected behavior of the component.

  - Persistent Object Store (Default)

    Slower but more reliable than an in-memory object store. Enables data recovery after the
    application restarts.

  - In-Memory Object Store

    Faster than a persistent memory store, but loses all the data if the application restarts.

## Aggregators Scopes

There are size-based, time-based, and group-based aggregators.

### Size-Based Aggregator

The **Size based aggregator** scope enables you to aggregate elements until a predefined number of
elements completes the aggregation.

```xml
<aggregators:size-based-aggregator  name="sizeBasedAggregator"
                                    maxSize="10"
                                    timeout="60"
                                    timeoutUnit="MINUTES"
                                    objectStore="exampleObjectStore">
    <aggregators:content>
        #[payload]
    </aggregators:content>
    <aggregators:incremental-aggregation>
        ...
    </aggregators:incremental-aggregation>
    <aggregators:aggregation-complete>
        ...
    </aggregators:aggregation-complete>
</aggregators:size-based-aggregator>
```

If the elements reach the **Max size** specified, two things occur:

- The elements in the storage are removed and the next element belongs to the new aggregation.

- The **Aggregation complete** route executes with the aggregated elements.

Additionally, if an **Aggregator listener** is registered to the aggregator scope, the listener’s
callback executes using the same set of elements.  
If the **Incremental aggregation** route is not null, and the **Max size** is not reached, then the
route component chain executes with all the aggregated elements, including the last element
aggregated.

You can also define a **Timeout** for the aggregator scope. In that case, a scheduled task with that
timeout as a delay is registered for execution. The time is computed from the time at which the
first element arrives, and no extra task is scheduled if there is another task waiting to be
executed. In the case of a timeout, the referenced listener executes only if it supports being
called by timeout.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Name</p></td><td><p>String</p></td><td><p>The name of the aggregator. An aggregator listener can later reference the scope by name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Content</p></td><td><p>Expression</p></td><td><p>The expression that defines what to aggregate. The result of the evaluation is the value stored in the aggregation.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Max Size</p></td><td><p>Number</p></td><td><p>The total number of elements to aggregate before considering the aggregation complete.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Timeout</p></td><td><p>Number</p></td><td><p>A maximum time to wait for the aggregation to complete. If the timeout is reached before the total number of elements is equal to Max Size, the aggregation is not considered complete. A value of <code>0</code> is not supported, to avoid constant group timeouts.</p></td><td><p>-1(UNLIMITED)</p></td><td></td></tr><tr><td><p>Timeout unit</p></td><td><p>Time Unit</p></td><td><p>The time unit in which to measure the timeout.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Object Store</p></td><td><p>Object Store</p></td><td><p>Either a name to reference a global object store or a definition of a private object store where the aggregated elements will be stored.</p></td><td><p>Default Object Store partition.</p></td><td></td></tr><tr><td><p>Aggregation Complete Route</p></td><td><p>Route</p></td><td><p>Components chain to execute once the aggregation is complete. The Aggregation Complete Route does not execute if the timeout is reached.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Incremental Aggregation Route</p></td><td><p>Route</p></td><td><p>Components chain to execute for every new element that is aggregated. The payload is the list of all the elements that have been aggregated in the aggregation from the first element to the one that is currently aggregated.</p></td><td></td><td></td></tr></tbody></table>

#### Raises

- AGGREGATORS:AGGREGATOR\_CONFIG

The Max size or Timeout fields have invalid values, for example, `maxSize < 0`.

- AGGREGATORS:OBJECT\_STORE\_ACCESS

An error occurred during an attempt to access the object store used to store the aggregated values.

### Time-Based Aggregator

The **Time based aggregator** scope enables you to aggregate elements until a specified time limit
is reached.

```xml
<aggregators:time-based-aggregator  name="timeBasedAggregator"
                                    period="60"
                                    periodUnit="MINUTES"
                                    maxSize="10"
                                    objectStore="exampleObjectStore">
    <aggregators:content>
        #[payload]
    </aggregators:content>
    <aggregators:incremental-aggregation>
        ...
    </aggregators:incremental-aggregation>
</aggregators:time-based-aggregator>
```

The period taken into account is computed from the time the first element arrives. After the
aggregation is released, the timer does not start until the next element arrives.

The aggregator also enables an **Incremental aggregation** route to be executed every time a new
element arrives, unless a **Max size** is set. If that is the case, the **Incremental aggregation**
route executes every time except when the size of the aggregated elements is equal to the **Max
size**. If an **Aggregator listener** is present at that moment, the listener callback is also
executed.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Name</p></td><td><p>String</p></td><td><p>The name of the aggregator. An aggregator listener can later reference the scope by name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Content</p></td><td><p>Expression</p></td><td><p>The expression that defines what to aggregate. The result of the evaluation is the value stored in the aggregation.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Period</p></td><td><p>Number</p></td><td><p>A time period to wait before considering the aggregation complete.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Period unit</p></td><td><p>Time Unit</p></td><td><p>The time unit in which to measure the time period.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Max Size</p></td><td><p>Number</p></td><td><p>The total number of elements to aggregate before considering the aggregation complete.</p></td><td><p>-1(UNLIMITED)</p></td><td></td></tr><tr><td><p>Object Store</p></td><td><p>Object Store</p></td><td><p>Either a name to reference a global object store or a definition of a private object store where the aggregated elements will be stored.</p></td><td><p>Default Object Store partition.</p></td><td></td></tr><tr><td><p>Incremental Aggregation Route</p></td><td><p>Route</p></td><td><p>Components chain to execute for every new element that is aggregated. The payload is the list of all the elements that have been aggregated in the aggregation from the first element to the one that is currently aggregated.</p></td><td></td><td></td></tr></tbody></table>

#### Raises

- AGGREGATORS:AGGREGATOR\_CONFIG

The Period or Max size fields have invalid values, for example, Period = 0.

- AGGREGATORS:OBJECT\_STORE\_ACCESS

An error occurred during an attempt to access the object store used to store the aggregated values.

### Group-Based Aggregator

The **Group based aggregator** scope enables you to aggregate elements into groups by group ID.

```xml
<aggregators:group-based-aggregator name="groupBasedAggregator"
                                    groupId="#[correlationId]"
                                    groupSize="#[itemSequenceInfo.sequenceSize]"
                                    evictionTime="180"
                                    evictionTimeUnit="SECONDS"
                                    timeout="60"
                                    timeoutUnit="MINUTES"
                                    objectStore="exampleObjectStore">
    <aggregators:content>
        #[payload]
    </aggregators:content>
    <aggregators:incremental-aggregation>
        ...
    </aggregators:incremental-aggregation>
    <aggregators:aggregation-complete>
        ...
    </aggregators:aggregation-complete>
</aggregators:group-based-aggregator>
```

If the elements reach the **Max size** specified for the group, two things occur:

- The elements in that group are removed from storage. The group is marked as complete and every new
  element that arrives at that group raises an exception.

- The **Aggregation complete** route executes with the aggregated elements of that particular group.

Every time a new element reaches the aggregator, an ID is resolved. If a group with that ID already
exists in the aggregator, the value is added to that group. Otherwise, a new group with that ID is
created and the received element is the first element in that group’s aggregation.

Additionally, if an **Aggregator listener** is registered to the aggregator scope, the listener’s
callback executes with the same set of elements.  
If the **Incremental aggregation** route is not null, and the **Max size** is not reached, then the
route component chain executes with all the aggregated elements, including the last element
aggregated.

The **Group based aggregator** scope introduces some important concepts:

- Group timeout  
  Specifies when a group must be released because all the necessary elements for the group did not
  arrive within the expected time. If a group has timed out but is not yet evicted, it rejects
  attempts to add any new values

- Group eviction  
  Specifies when a group is removed from the aggregator, regardless of whether it was completed or
  timed out. If a new element with that group’s ID is received by the aggregator, the group is
  created again.

Lastly, when elements that reach group-based aggregators come from a sequence that is split (by a
[ForEach](https://docs.mulesoft.com/mule-runtime/latest/for-each-scope-concept) component for example), each element is
assigned a different `sequenceNumber`. In that case, the elements are sorted in increasing order
prior to the aggregation release.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Name</p></td><td><p>String</p></td><td><p>The name of the aggregator. An aggregator listener can later reference the scope by name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Content</p></td><td><p>Expression</p></td><td><p>The expression that defines what to aggregate. The result of the evaluation is the value stored in the aggregation.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Group Id</p></td><td><p>Expression</p></td><td><p>The expression to evaluate for every new message received to obtain the ID for the group in which it should be aggregated..</p></td><td><p>#[correlationId]</p></td><td></td></tr><tr><td><p>Group Size</p></td><td><p>Number</p></td><td><p>The maximum size to assign to the group with the group ID resolved. All messages with the same group ID must have the same group size. If not, only the first resolved group size is considered correct. A warning is logged for every group that does not match.</p></td><td><p>#[itemSequenceInfo.sequenceSize]</p></td><td></td></tr><tr><td><p>Eviction Time</p></td><td><p>Number</p></td><td><p>The time to remember a group ID after it is completed or timed out (0 means: don’t remember, -1: remember forever)</p></td><td><p>180</p></td><td></td></tr><tr><td><p>Eviction Time Unit</p></td><td><p>Time Unit</p></td><td><p>The time unit for the Eviction Time.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Timeout</p></td><td><p>Number</p></td><td><p>The maximum time to wait for the aggregation of a group to complete. If the timeout is reached before the total number of elements in the group equals the group’s size, the aggregator triggers <code>notifyListenerOnTimeout</code>. This allows timed-out aggregations to be picked up by the Aggregator Listener if <code>IncludeTimedOutGroups</code> is set to <code>true</code>, without marking them as complete. Additionally, the <code>IncludeTimedOutGroups</code> parameter determines whether these timed-out groups are passed to the listener without marking the aggregation as complete. To avoid constant group timeouts, a value of <code>0</code> is not supported.</p></td><td><p>-1(UNLIMITED)</p></td><td></td></tr><tr><td><p>Timeout unit</p></td><td><p>Time Unit</p></td><td><p>The time unit in which to measure the timeout.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Object Store</p></td><td><p>Object Store</p></td><td><p>Either a name to reference a global object store or a definition of a private object store where the aggregated elements are stored.</p></td><td><p>Default Object Store partition</p></td><td></td></tr><tr><td><p>Aggregation Complete Route</p></td><td><p>Route</p></td><td><p>Components chain to execute once the aggregation is complete.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Incremental Aggregation Route</p></td><td><p>Route</p></td><td><p>Components chain to execute for every new element that is aggregated. The payload is the list of all the elements that have been aggregated in the aggregation from the first element to the one that is currently aggregated.</p></td><td></td><td></td></tr></tbody></table>

#### Raises

- AGGREGATORS:GROUP\_COMPLETED

An error occurred during an attempt to add a new element to an already completed group that was not
yet evicted.

- AGGREGATORS:GROUP\_TIMED\_OUT

An error occurred during an attempt to add a new element to a group that timed out but had not yet
been evicted.

- AGGREGATORS:NO\_GROUP\_ID

The expression that resolves to the group ID returns null.

- AGGREGATORS:NO\_GROUP\_SIZE

The expression that resolves to the group size returns null.

- AGGREGATORS:AGGREGATOR\_CONFIG

The Group size or Timeout fields have invalid values, for example, groupSize < 0.

- AGGREGATORS:OBJECT\_STORE\_ACCESS

An error occurred during an attempt to access the object store used to store the aggregated values.

## Sources

### Aggregator Listener

An **Aggregator listener** is a source for listening to elements triggered by an aggregator scope.

`<aggregators:aggregator-listener aggregatorName="exampleAggregator" includeTimedOutGroups="false">`

> [!IMPORTANT] An Aggregator listener references only aggregator scopes that are inside a flow.
> Aggregator scopes declared in a subflow are not visible to Aggregator listeners.

After the aggregator scope referenced by the listener completes an aggregation, the listener is
triggered with a list of all the elements.  
Because the **Aggregator listener** is a source, it is located in a different flow than the
aggregator. The listener cannot access the context from the aggregator’s flow, and therefore cannot
access the flow’s variables.

Although you can use aggregation listeners for any kind of aggregator, it is important for
time-driven asynchronous aggregations, which do not execute an aggregator route and can reach
components only in flows with an aggregator listener as the source.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Aggregator Name</p></td><td><p>String</p></td><td><p>The name of the aggregator to listen to. After that aggregator releases its elements, the listener is executed. Each listener can reference only one aggregator, and each aggregator can be referenced by at most one listener.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Include Timed Out Groups</p></td><td><p>Boolean</p></td><td><p>Indicates whether the listener should be triggered when a group is released due to a timeout.</p></td><td><p>false</p></td><td></td></tr></tbody></table>

## Aggregation Attributes

Each time a message goes through an aggregation, some attributes with information about the
aggregation are added to the message.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><p>Aggregation ID</p></td><td><p>String</p></td><td><p>The ID from the group in which the element is aggregated. If the aggregation strategy does not aggregate by group, this field is an autogenerated value that is kept until the aggregation is released (as with group-based and time-based aggregators).</p></td></tr><tr><td><p>First Item Arrival Time</p></td><td><p>Date</p></td><td><p>The time when the first value is aggregated.</p></td></tr><tr><td><p>Last Item Arrival Time</p></td><td><p>Date</p></td><td><p>The time when the last value is aggregated.</p></td></tr><tr><td><p>Is Aggregation Complete</p></td><td><p>Boolean</p></td><td><p>True if the aggregation is complete, False otherwise.</p></td></tr></tbody></table>

### Redelivery Policy

Configures the redelivery policy for executing requests that generate errors. You can add a
redelivery policy to any source in a flow.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Max Redelivery Count</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum number of times that a redelivered request can be processed unsuccessfully before returning a REDELIVERY_EXHAUSTED error.</p></td><td></td><td></td></tr><tr><td><p>Use Secure Hash</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If <code>true</code>, Mule uses a secure hash algorithm to identify a redelivered message.</p></td><td></td><td></td></tr><tr><td><p>Message Digest Algorithm</p></td><td><div><div><p>String</p></div></div></td><td><p>Secure hashing algorithm to use if the &lt;b&gt;Use Secure Hash&lt;b/&gt; field is <code>true</code>. If the payload of the message is a Java object, Mule ignores this value and returns the value that the payload’s <code>hashCode()</code> returned.</p></td><td></td><td></td></tr><tr><td><p>Id Expression</p></td><td><div><div><p>String</p></div></div></td><td><p>One or more expressions that determine when a message was redelivered. This property can be set only if the &lt;b&gt;Use Secure Hash&lt;/b&gt; field is <code>false</code>.</p></td><td></td><td></td></tr><tr><td><p>Object Store</p></td><td><div><div><p>Object Store</p></div></div></td><td><p>Configures the object store that stores the redelivery counter for each message.</p></td><td></td><td></td></tr></tbody></table>

## System Properties

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Property</th><th>Description</th><th>Default Value</th><th>Example</th></tr></thead><tbody><tr><td><p><code>mule.aggregator.executor.failOnStartIfNoQuorum</code></p></td><td><p>Currently a Mule app deployment fails, if the quorum constraint is not met. This system property sends the quorum poll to the background to deploy the Mule app.</p></td><td><p><code>True</code></p></td><td><p><code>-M-Dmule.aggregator.executor.failOnStartIfNoQuorum=false</code></p></td></tr><tr><td><p><code>mule.aggregator.executor.delayForQuorum</code></p></td><td><p>Configures the time (in milliseconds) between quorum polls, and the property takes effect if the <code>mule.aggregator.executor.failOnStartIfNoQuorum</code> property has a value of <code>false</code>.</p></td><td><p><code>100</code></p></td><td><p><code>-M-Dmule.aggregator.executor.delayForQuorum=200</code></p></td></tr><tr><td><p><code>mule.aggregatorsSchedulingPeriod</code></p></td><td><p>Configures the scheduling period (in milliseconds) to determine if Size-Based or Time-Based aggregators reached the configured size. The module triggers a GET call every 1 second.</p></td><td></td><td><p><code>-M-Dmule.aggregatorsSchedulingPeriod=1</code></p></td></tr></tbody></table>

## See Also

- [Aggregators Module Examples](https://docs.mulesoft.com/aggregators-module/latest/aggregators-examples)

- [Salesforce Help](https://help.salesforce.com)
