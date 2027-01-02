---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 656de6b56618c81fb05a2066aa2995febaaf00f6fe0abef242d9f268e5a780db
title: Class JobStepExecution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.job.JobStepExecution.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.job.JobStepExecution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c8f089f3c4da7fe06bd929a28bc0d1b6136a85166746c966449993817eda7a6
products:
  - B2C Commerce
---

# Class JobStepExecution

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.job.JobStepExecution](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.job.JobStepExecution.md)

Represents an execution of a step that belongs to a job. The job execution this step execution belongs to can be
accessed via [getJobExecution()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.job.JobStepExecution.md#getjobexecution). If a pipeline is used to implement a step this step execution is available
in the pipeline dictionary under the key 'JobStepExecution'. If a script module is used to implement a step this step
execution is available as the second parameter of the module's function that is used to execute the step, e.g.:


```
...
exports.execute( parameters, stepExecution)
{
     ...
     var jobExecution = stepExecution.getJobExecution();
     ...
}
...
```



## Property Summary

| Property | Description |
| --- | --- |
| [ID](#id): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the ID of this step execution. |
| [jobExecution](#jobexecution): [JobExecution](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.job.JobExecution.md) `(read-only)` | Returns the job execution this step execution belongs to. |
| [stepID](#stepid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the ID of the step this step execution belongs to. |
| [stepTypeID](#steptypeid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the ID of the step type of the step this step execution belongs to. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.job.JobStepExecution.md#getid)() | Returns the ID of this step execution. |
| [getJobExecution](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.job.JobStepExecution.md#getjobexecution)() | Returns the job execution this step execution belongs to. |
| [getParameterValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.job.JobStepExecution.md#getparametervaluestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the value of the parameter of the step this step execution belongs to. |
| [getStepID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.job.JobStepExecution.md#getstepid)() | Returns the ID of the step this step execution belongs to. |
| [getStepTypeID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.job.JobStepExecution.md#getsteptypeid)() | Returns the ID of the step type of the step this step execution belongs to. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### ID
- ID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the ID of this step execution.


---

### jobExecution
- jobExecution: [JobExecution](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.job.JobExecution.md) `(read-only)`
  - : Returns the job execution this step execution belongs to.


---

### stepID
- stepID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the ID of the step this step execution belongs to.


---

### stepTypeID
- stepTypeID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the ID of the step type of the step this step execution belongs to.


---

## Method Details

### getID()
- getID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of this step execution.

    **Returns:**
    - the ID of this step execution.


---

### getJobExecution()
- getJobExecution(): [JobExecution](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.job.JobExecution.md)
  - : Returns the job execution this step execution belongs to.

    **Returns:**
    - the job execution this step execution belongs to.


---

### getParameterValue(String)
- getParameterValue(name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Returns the value of the parameter of the step this step execution belongs to.

    **Parameters:**
    - name - The name of the parameter.

    **Returns:**
    - the value of the parameter of the step this step execution belongs to.


---

### getStepID()
- getStepID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the step this step execution belongs to.

    **Returns:**
    - the ID of the step this step execution belongs to.


---

### getStepTypeID()
- getStepTypeID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the step type of the step this step execution belongs to.

    **Returns:**
    - the ID of the step type of the step this step execution belongs to.


---


