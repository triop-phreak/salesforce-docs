---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: adf49c63a258e9a230db184c09c451e558d4527faccdaf8ff357e82ad7edf835
title: OrgPartition Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-cache/orgpartition/apex-class-cache-orgpartition.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-cache-orgpartition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96e5c4d5adb0ad9e728ce035c67f11527a61e013bc9ec6f5d67aadd27c95144d
products:
  - Salesforce Platform
---

# OrgPartition Class

Contains methods to manage cache values in the org cache of a specific partition. Unlike the session cache, the org cache is not tied to any session. It’s available to the org across requests and to all users.

## Namespace

[Cache](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-cache.md)

## Usage

This class extends [Cache.Partition](https://developer.salesforce.com/docs/platform/apex-ref/references/partition/apex-class-cache-partition.md#partition-class) and inherits all its non-static methods. Utility methods for creating and validating keys aren’t supported and can be called only from the `Cache.Partition` parent class. For a list of `Cache.Partition` methods, see [Partition Methods](https://developer.salesforce.com/docs/platform/apex-ref/references/partition/apex-class-cache-partition.md#partition-methods).

To get an org partition, call `Cache.Org.getPartition` and pass in a fully qualified partition name, as follows.



```apex
Cache.OrgPartition orgPartition = Cache.Org.getPartition('namespace.myPartition');
```

See [Cache Key Format for Partition Methods](https://developer.salesforce.com/docs/platform/apex-ref/references/partition/apex-class-cache-partition.md#cache-key-format-for-partition-methods).

The org cache supports concurrent reads and writes across multiple simultaneous Apex transactions, but the results can be indeterminate. See [Platform Cache Considerations](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-platform-cache-limitations.html) in the _Apex Developer Guide_.

Org cache operations are atomic transactions. If the Apex request that the cache operations run in fails, then all cache operations in that request are rolled back. See [Platform Cache Internals](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-platform-cache-internals.html) in the _Apex Developer Guide_.

## Example

This class is the controller for a sample Visualforce page (shown in the subsequent code sample). The controller shows how to use the methods of `Cache.OrgPartition` to manage a cache value on a particular partition. The controller takes inputs from the Visualforce page for the partition name, key name for a counter, and initial counter value. The controller contains default values for these inputs. When you click **Rerender** on the Visualforce page, the `go()` method is invoked and increases the counter by one. When you click **Remove Key**, the counter key is removed from the cache. The counter value gets reset to its initial value when it’s re-added to the cache.

**note:** If another user logs in and runs this sample, the user gets the cache values that were last added or updated by the previous user. For example, if the counter value was five, the next user sees the counter value as increased to six.



```apex
public with sharing class OrgPartitionController {

    // Name of a partition
    String partitionInput = 'local.myPartition';
    // Name of the key
    String counterKeyInput = 'counter';
    // Key initial value
    Integer counterInitValue = 0;
    // Org partition object
    Cache.OrgPartition orgPartition;

    // Constructor of the controller for the Visualforce page.
    public OrgPartitionController() {
    }

    // Adds counter value to the cache.
    // This method is called when the Visualforce page loads.
    public void init() {
        // Create the partition instance based on the partition name
        orgPartition = getPartition();

        // Create the partition instance based on the partition name
        // given in the Visualforce page or the default value.
        orgPartition = Cache.Org.getPartition(partitionInput);

        // Add counter to the cache with an initial value
        //  or increment it if it's already there.
        if (!orgPartition.contains(counterKeyInput)) {
            orgPartition.put(counterKeyInput, counterInitValue);
        } else {
            orgPartition.put(counterKeyInput, getCounter() + 1);
        }
    }

    // Returns the org partition based on the partition name
    // given in the Visualforce page or the default value.
    private Cache.OrgPartition getPartition() {
       if (orgPartition == null) {
            orgPartition = Cache.Org.getPartition(partitionInput);
       }

       return orgPartition;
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
        // Get the org partition object
        orgPartition = getPartition();
        // Increase the cached counter value or set it to 0
        //  if it's not cached.
        if (orgPartition.contains(counterKeyInput)) {
            orgPartition.put(counterKeyInput, getCounter() + 1);
        } else {
            orgPartition.put(counterKeyInput, counterInitValue);
        }

        return null;
    }

    // Method invoked by the Remove button on the Visualforce page.
    // Removes the datetime cached value from the org cache.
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

This is the Visualforce page that corresponds to the `OrgPartitionController` class.



```visualforce
<apex:page controller="OrgPartitionController" action="{!init}">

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
