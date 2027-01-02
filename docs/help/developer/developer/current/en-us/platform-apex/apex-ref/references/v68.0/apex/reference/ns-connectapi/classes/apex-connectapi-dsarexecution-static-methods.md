---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72ffcaf28ea488e96fb4f22c61cdf24e9f6e0d77fa57cc6f8c64c5ee63b65993
title: DsarExecution Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-dsarexecution-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-dsarexecution-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4b933c0f4ff43760420c56e737ff91cb5fb4dae7e7c31feb5a60cb031c52c68
products:
  - Salesforce Platform
---

# DsarExecution Class

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## DsarExecution Methods

These methods are for `DsarExecution`. All methods are static.

- **[execute(dsarExecuteInputParam)](#executedsarexecuteinputparam)**


    Run a data subject access request.

- **[getFile(policyFileId)](#getfilepolicyfileid)**


    Return the data subject access request file.

### `execute(dsarExecuteInputParam)`

Run a data subject access request.

#### API Version

67.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.DsarExecuteOutput execute(ConnectApi.DsarExecuteInput dsarExecuteInputParam)`


#### Parameters

- _dsarExecuteInputParam_

  - : Type: [`ConnectApi.DsarExecuteInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-dsar-execute.md)

    A ConnectApi.DsarExecuteInput class containing the data subject ID and policy name for the data subject access request.

#### Return Value

Type: [`ConnectApi.DsarExecuteOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-dsar-execute-output.md)

#### Usage

Your org must have the Data Subject Access Request Portability feature. Only users with the Execute Data Subject Access Policies (`ExecuteDsarPolicy`) permission can run a data subject access request.

This method starts an asynchronous request and returns a `policyFileId`. Use `getFile(policyFileId)` to get the file when it's ready.

#### Example

```apex
ConnectApi.DsarExecuteInput input = new ConnectApi.DsarExecuteInput();
input.dataSubjectId = '003XXXXXXXXXXXXXXX'; // record (Contact or Individual) id
input.policyName = 'My_Dsar_Policy'; // policy developer name
ConnectApi.DsarExecuteOutput out = ConnectApi.DsarExecution.execute(input);

System.debug('success=' + out.success);
System.debug('errorMessage=' + out.errorMessage);
System.debug('warnings=' + out.warnings);
if (out.result != null) {
    System.debug('policyFileId=' + out.result.policyFileId);
    System.debug('policyFileStatus=' + out.result.policyFileStatus); // expect "In Progress"
    System.debug('policyFileUrl=' + out.result.policyFileUrl);
}
```

### `getFile(policyFileId)`

Return the data subject access request file.

#### API Version

67.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.DsarGetFileApexResult getFile(String policyFileId)`


#### Parameters

- _policyFileId_

  - : Type: String

    ID of the generated policy file.

#### Return Value

Type: [`ConnectApi.DsarGetFileApexResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-dsar-get-file-apex-result.md)

#### Usage

Your org must have the Data Subject Access Request Portability feature. Only users with the Execute Data Subject Access Policies (`ExecuteDsarPolicy`) permission can get a data subject access request file.

If the file is in progress, expired, or deleted, this method returns a not-found error. When the method returns the file inline, its status changes to Downloaded.

When `isFileLink` is false, `data` contains the file content, up to 5 MB. Parsing a file close to 5 MB with `JSON.deserializeUntyped` risks exceeding the 6 MB synchronous Apex heap limit. For large files, parse `data` in asynchronous Apex, such as a Queueable class, which has a 12 MB heap limit.

#### Example

```apex
ConnectApi.DsarGetFileApexResult result = ConnectApi.DsarExecution.getFile('0jexx00000002oDAAQ');

System.debug('isFileLink = ' + result.isFileLink);
System.debug('data = ' + result.data);
System.debug('downloadUrl = ' + result.downloadUrl);
```
