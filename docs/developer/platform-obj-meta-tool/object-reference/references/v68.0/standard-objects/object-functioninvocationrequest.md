---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 481179634188f28cd38f5d5f4296772a678f194b46f43489a04b157d4c8857d0
title: FunctionInvocationRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-functioninvocationrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-functioninvocationrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 353169be8153ccb4aa9dfede894f972673e858c9c4dda65b36f46346ba211d1f
products:
  - Salesforce Platform
---
# FunctionInvocationRequest

Represents invocation information for a Salesforce Function.

When a Salesforce Function is invoked using the Apex `functions.Function` invoke methods, a FunctionInvocationRequest record is created that contains information on the status and results of the invocation.

## Version

Introduced in API version 52.0.

## Supported Calls

`delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `undelete()`, `update()`

## Fields

### CallbackStatus

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The status of the callback for asynchronous invocations. This field is new in API version 52.0.

The default value is 'PendingResponse'.
- **Possible values:**
  - **Completed** — Completed — Not used for the Salesforce Functions beta.
  - **Enqueued** — Enqueued — The Function has completed (either successfully or unsuccessfully), and the callback has been enqueued for asynchronous execution in the Salesforce org.
  - **Failed** — Failed — Not used for the Salesforce Functions beta.
  - **PendingResponse** — PendingResponse — The Function has not yet completed, so the callback has not been called yet.

### ExecutionTime

- **Type:** long
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The execution time of the Function in milliseconds.

### ExtendedResponse

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** JSON object with additional information about the result of the Function execution.

### FunctionName

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Name of the Function that was invoked. This name is case-sensitive and uses the format “`project name`-`function name`”

### InvokingNamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 56.0
- **Description:** Prefix of the namespace that invokes the function. A namespace can invoke the global function using an installed package via Apex.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The namespace prefix that is associated with this object. This object is available in API version 53.0 and later. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### Response

- **Type:** base64
- **Properties:** Filter, Nillable, Sort

### ResponseBody

- **Type:** base64
- **Properties:** Create, Update
- **Description:** Response body of the invoked Function.

### ResponseContentType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Content type of the response body of the invoked Function. For example, the content type could be `application/json`, `text/csv`, or various other values depending on what the Function returned.

### ResponseFileFieldData

- **Type:** id
- **Properties:** Nillable

### ResponseLength

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Length of the response body.

### ResponseName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Name of response, not currently used.

### ResponseUncompressedLength

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Uncompressed length of the Function response, if the response content was compressed.

### StackTrace

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** If there was an error invoking the function, this field contains the Function stack trace.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Status of the invoked Function. Functions that are invoked asynchronously can be in a queued `InProgress` state before they are invoked.

The default value is 'New'.
- **Possible values:**
  - **Dispatched** — Dispatched — Not used for the Salesforce Functions beta.
  - **Error** — Error — The Function failed to execute due to either an error starting the Function, or an error while the Function was running.
  - **FunctionInProgress** — FunctionInProgress — The Function invocation has been sent to the Salesforce Functions compute environment, and is running.
  - **InProgress** — InProgress — The Function invocation request has been enqueued.
  - **New** — New — The Function invocation request has been created, but not enqueued yet.
  - **Success** — Success — The Function has completed execution. For status on whether the callback has been called, see the CallbackStatus field.

## Usage

Treat FunctionInvocationRequest records as read-only records used to get information about a specific Function invocation. To invoke Functions, use the Apex `functions.Function` class invoke methods.

FunctionInvocationRequest is not supported in Trialforce templates or org snapshots.

