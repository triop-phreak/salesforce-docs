---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 322492620bc1b778a9de2f8e23643519266b0728bcf6a480e7c6ecea87bd32fc
title: Class JobExecution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.job.JobExecution.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.job.JobExecution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0cef645bb3d5ae6ba85c71520da5fd10911bb24596b15e4c79e16078d76e2fa9
products:
  - B2C Commerce
---

# Class JobExecution

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.job.JobExecution](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.job.JobExecution.md)

Represents an execution of a job. The job execution can be accessed from a [JobStepExecution](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.job.JobStepExecution.md) via
[JobStepExecution.getJobExecution()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.job.JobStepExecution.md#getjobexecution). If a pipeline is used to implement a step the step execution is available
in the pipeline dictionary under the key 'JobStepExecution'. If a script module is used to implement a step the step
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
| [ID](#id): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the ID of this job execution. |
| [context](#context): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) `(read-only)` | Returns the job context which can be used to share data between steps. |
| [jobID](#jobid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the ID of the job this job execution belongs to. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getContext](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.job.JobExecution.md#getcontext)() | Returns the job context which can be used to share data between steps. |
| [getID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.job.JobExecution.md#getid)() | Returns the ID of this job execution. |
| [getJobID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.job.JobExecution.md#getjobid)() | Returns the ID of the job this job execution belongs to. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### ID
- ID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the ID of this job execution.


---

### context
- context: [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) `(read-only)`
  - : Returns the job context which can be used to share data between steps. NOTE: Steps should be self-contained, the
      job context should only be used when necessary and with caution. If two steps which are running in parallel in
      the same job store data in the job context using the same key the result is undefined. Don't add any complex data
      to the job context since only simple data types are supported (for example, String and Integer).



---

### jobID
- jobID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the ID of the job this job execution belongs to.


---

## Method Details

### getContext()
- getContext(): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)
  - : Returns the job context which can be used to share data between steps. NOTE: Steps should be self-contained, the
      job context should only be used when necessary and with caution. If two steps which are running in parallel in
      the same job store data in the job context using the same key the result is undefined. Don't add any complex data
      to the job context since only simple data types are supported (for example, String and Integer).


    **Returns:**
    - the map that represents the job context.


---

### getID()
- getID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of this job execution.

    **Returns:**
    - the ID of this job execution.


---

### getJobID()
- getJobID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the job this job execution belongs to.

    **Returns:**
    - the ID of the job this job execution belongs to.


---


