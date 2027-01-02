---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a63a991b5e243fc6cc4bf7df4fda1ba6a73ab6e5ee34d2ba1cdecf9b54b67cae
title: SessionPartition Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-cache/sessionpartition/apex-class-cache-sessionpartition.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-cache-sessionpartition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: abbfd364c139ba241582d42696085484b1dfa8670c1eda3d1ac17cb759750a72
products:
  - Salesforce Platform
---

# SessionPartition Class

Contains methods to manage cache values in the session cache of a specific partition.

## Namespace

[Cache](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-cache.md)

## Usage

This class extends [Cache.Partition](https://developer.salesforce.com/docs/platform/apex-ref/references/partition/apex-class-cache-partition.md#partition-class) and inherits all of its non-static methods. Utility methods for creating and validating keys are not supported and can be called only from the `Cache.Partition` parent class. For a list of `Cache.Partition` methods, see [Partition Methods](https://developer.salesforce.com/docs/platform/apex-ref/references/partition/apex-class-cache-partition.md#partition-methods).

To get a session partition, call `Cache.Session.getPartition` and pass in a fully qualified partition name, as follows.



```apex
Cache.SessionPartition sessionPartition = Cache.Session.getPartition('namespace.myPartition');
```

See [Cache Key Format for Partition Methods](https://developer.salesforce.com/docs/platform/apex-ref/references/partition/apex-class-cache-partition.md#cache-key-format-for-partition-methods).

## Example

This class is the controller for a sample Visualforce page (shown in the subsequent code sample). The controller shows how to use the methods of `Cache.SessionPartition` to manage a cache value on a particular partition. The controller takes inputs from the Visualforce page for the partition name, key name for a counter, and initial counter value. The controller contains default values for these inputs. When you click **Rerender** on the Visualforce page, the `go()` method is invoked and increases the counter by one. When you click **Remove Key**, the counter key is removed from the cache. The counter value gets reset to its initial value when it’s re-added to the cache.



```java
public with sharing class SessionPartitionController {

   // Name of a partition in the local namespace
   String partitionInput = 'local.myPartition';
   // Name of the key
   String counterKeyInput = 'counter';
   // Key initial value
   Integer counterInitValue = 0;
   // Session partition object
   Cache.SessionPartition sessionPartition;

    // Constructor of the controller for the Visualforce page.
    public SessionPartitionController() {
    }

    // Adds counter value to the cache.
    // This method is called when the Visualforce page loads.
    public void init() {
        // Create the partition instance based on the partition name
        sessionPartition = getPartition();

        // Add counter to the cache with an initial value
        //  or increment it if it's already there.
        if (!sessionPartition.contains(counterKeyInput)) {
            sessionPartition.put(counterKeyInput, counterInitValue);
        } else {
            sessionPartition.put(counterKeyInput, getCounter() + 1);
        }
    }

    // Returns the session partition based on the partition name
    // given in the Visualforce page or the default value.
    private Cache.SessionPartition getPartition() {
       if (sessionPartition == null) {
            sessionPartition = Cache.Session.getPartition(partitionInput);
       }

       return sessionPartition;
     }

    // Return counter from the cache.
    public Integer getCounter() {
        return (Integer)getPartition().get(counterKeyInput);
    }

    // Invoked by the Submit button to save input values
    //  supplied by the user.
    public PageReference save() {
        // Reset the initial key value in the cache
        getPartition().put(counterKeyInput, counterInitValue);

        return null;
    }

    // Method invoked by the Rerender button on the Visualforce page.
    // Updates the values of various cached values.
    // Increases the values of counter and the MyData counter if those
    //   cache values are still in the cache.
    public PageReference go() {
        // Get the partition object
        sessionPartition = getPartition();
        // Increase the cached counter value or set it to 0
        //  if it's not cached.
        if (sessionPartition.contains(counterKeyInput)) {
            sessionPartition.put(counterKeyInput, getCounter() + 1);
        } else {
            sessionPartition.put(counterKeyInput, counterInitValue);
        }

        return null;
    }

    // Method invoked by the Remove button on the Visualforce page.
    // Removes the datetime cached value from the session cache.
    public PageReference remove() {
        getPartition().remove(counterKeyInput);

        return null;
    }

    // Get and set methods for accessing variables
    // that correspond to the input text fields on
    // the Visualforce page.
    public String getPartitionInput() {
        return partitionInput;
    }

    public String getCounterKeyInput() {
        return counterKeyInput;
    }

    public Integer getCounterInitValue() {
        return counterInitValue;
    }

    public void setPartitionInput(String partition) {
        this.partitionInput = partition;
    }

    public void setCounterKeyInput(String keyName) {
        this.counterKeyInput = keyName;
    }

    public void setCounterInitValue(Integer counterValue) {
        this.counterInitValue = counterValue;
    }
}
```

This is the Visualforce page that corresponds to the `SessionPartitionController` class.



```visualforce
<apex:page controller="SessionPartitionController" action="{!init}">

    <apex:form >
        <br/>Partition with Namespace Prefix: <apex:inputText value="{!partitionInput}"/>
        <br/>Counter Key Name: <apex:inputText value="{!counterKeyInput}"/>
        <br/>Counter Initial Value: <apex:inputText value="{!counterInitValue}"/>
        <apex:commandButton action="{!save}" value="Save Key Input Values"/>
    </apex:form>

    <apex:outputPanel id="output">
        <br/>Cached Counter: <apex:outputText value="{!counter}"/>
    </apex:outputPanel>

    <br/>
    <apex:form >
        <apex:commandButton id="go" action="{!go}" value="Rerender" rerender="output"/>
        <apex:commandButton id="remove" action="{!remove}" value="Remove Key" rerender="output"/>
    </apex:form>

</apex:page>
```

**See Also**

- [_Apex Developer Guide_: Platform Cache](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-cache-namespace-overview.html)
