---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9046e8802ef807521b2583abbac13861659e5ed8f6051628547adcb2d0fd78ce
title: Operations Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-metadata/operations/apex-class-metadata-operations.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-operations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de0acb8ab04b651bbad24fd9fbada7e5ab6693718b2de72114d631f2c0c3e876
products:
  - Salesforce Platform
---

# Operations Class

Represents a class to execute metadata operations, such as retrieving or deploying custom metadata.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use the `Metadata.Operations` class to execute metadata operations. For more information on use cases and restrictions of metadata operations in Apex, see [Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md).

## Example: Retrieve Metadata

The following example retrieves the “MyTestCustomMDType” custom metadata record from the subscriber org, and inspects the custom fields.


```apex
public with sharing class ReadMetadata {
  public void retrieveMetadata () {
    // List fullnames of components we want to retrieve
    List<String> componentNameList = 
new List<String>{'ISVNamespace__TestCustomMDType.MyTestCustomMDType'};

    // Retrieve components that are records of custom metadata types
    // based on name
    List<Metadata.Metadata> components = Metadata.Operations.retrieve(
Metadata.MetadataType.CustomMetadata, componentNameList);
    Metadata.CustomMetadata customMetadataRecord = (Metadata.CustomMetadata) components.get(0);

    // Check fields of retrieved component
    List<Metadata.CustomMetadataValue> values = customMetadataRecord.values;
    for (integer i = 0; i < values.size(); i++) {
      if (values.get(i).field == 'testField__c' && 
          values.get(i).value == 'desired value') {
        // ...process accordingly...
      }
    }
  }
}
```

## Example: Deploy Metadata

The following example uses the Metadata API in Apex to update the customField custom field value of the MetadataRecordName custom metadata record and deploy this change into the subscriber org. Because the deployment is asynchronous, you must provide a callback class that implements the `Metadata.DeployCallback` interface, which is then used when the queued deployment completes.


```apex
public with sharing class CreateMetadata{
  public void updateAndDeployMetadata() {
    // Setup custom metadata to be created in the subscriber org.
    Metadata.CustomMetadata customMetadata =  new Metadata.CustomMetadata();
    customMetadata.fullName = 'ISVNamespace__MetadataTypeName.MetadataRecordName';

    Metadata.CustomMetadataValue customField = new Metadata.CustomMetadataValue();
    customField.field = 'customField__c';
    customField.value = 'New value';

    customMetadata.values.add(customField);

    Metadata.DeployContainer mdContainer = new Metadata.DeployContainer();
    mdContainer.addMetadata(customMetadata);

    // Setup deploy callback, MyDeployCallback implements
    // the Metadata.DeployCallback interface (code for
    // this class not shown in this example)
    MyDeployCallback callback = new MyDeployCallback();

    // Enqueue custom metadata deployment
    Id jobId = Metadata.Operations.enqueueDeployment(mdContainer, callback);
  }
}
```

## Example: Create Two Metadata Records Synchronously

Create a metadata record along with another one that references it in the same transaction. If the parent record was installed with a namespace, prefix the developer name with _recordNs\_\__.

**note:** No custom metadata relationship can relate records of the same type to each other.


```apex
public with sharing class CreateMetadata {
 
    public Id doCreate(
        String parentRecDevName,
        String parentRecLabel, 
        String childRecDevName, 
        String childRecLabel) {
 
        Metadata.DeployContainer mdContainer = new Metadata.DeployContainer();
 
        Metadata.CustomMetadata parentRecord = new Metadata.CustomMetadata();
        parentRecord.fullName = 'ParentType.' + parentRecDevName;
        parentRecord.label = parentRecLabel;
        mdContainer.addMetadata(parentRecord);
 
        Metadata.CustomMetadata childRecord = new Metadata.CustomMetadata();
        childRecord.fullName = 'ChildType.' + childRecDevName;
        childRecord.label = childRecLabel;
        Metadata.CustomMetadataValue relValue = new Metadata.CustomMetadataValue();
        relValue.field = 'Parent__c';
        relValue.value = parentRecDevName;
        childRecord.values.add(relValue);
        mdContainer.addMetadata(childRecord);
 
        Id jobId = Metadata.Operations.enqueueDeployment(mdContainer, null);
        return jobId;
    }
 
}
```

-   **[Operations Methods](#operations-methods)**  


## Operations Methods

The following are methods for `Operations`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.Operations`.

-   **[enqueueDeployment(container, callback)](#enqueuedeploymentcontainer-callback)**  


    Deploys custom metadata components asynchronously.

-   **[retrieve(type, fullNames)](#retrievetype-fullnames)**  


    Retrieves a list of custom metadata components.


### clone()

Makes a duplicate copy of the `Metadata.Operations`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

### enqueueDeployment(container, callback)

Deploys custom metadata components asynchronously.

#### Signature

To preserve service function, we limit the number of Metadata API deployments originating from Apex that can be enqueued at a time. See [Limit on Enqueued Deployments from Apex](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/enqueued-apex-deployments.htm)

`public static Id enqueueDeployment(Metadata.DeployContainer container, Metadata.DeployCallback callback)`



#### Parameters

-   **_container_**:

    Type: [Metadata.DeployContainer](https://developer.salesforce.com/docs/platform/apex-ref/references/deploycontainer/apex-class-metadata-deploycontainer.md#deploycontainer-class)

    Container that contains the set of metadata components to deploy.

-   **_callback_**:

    Type: [Metadata.DeployCallback](https://developer.salesforce.com/docs/platform/apex-ref/references/deploycallback/apex-interface-metadata-deploycallback.md#deploycallback-interface)

    A class that implements the `Metadata.DeployCallback` interface. Used by Salesforce to return information about the deployment results.


#### Return Value

Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

ID of deployment request.

### retrieve(type, fullNames)

Retrieves a list of custom metadata components.

#### Signature

`public static List<Metadata.Metadata> retrieve(Metadata.MetadataType type, List<String> fullNames)`



#### Parameters

-   **_type_**:

    Type: [Metadata.MetadataType](https://developer.salesforce.com/docs/platform/apex-ref/references/metadatatype/apex-enum-metadata-metadatatype.md#metadatatype-enum)

    The metadata component type.

-   **_fullNames_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\>

    A list of component names to retrieve. For information on component name formats, see [Metadata.fullName()](https://developer.salesforce.com/docs/platform/apex-ref/references/metadata/apex-class-metadata-metadata.md#fullname).


#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Metadata.Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/metadata/apex-class-metadata-metadata.md#metadata-class)>

