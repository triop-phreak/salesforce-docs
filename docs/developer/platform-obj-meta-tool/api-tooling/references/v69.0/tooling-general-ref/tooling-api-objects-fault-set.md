---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6fb01d16669c58638600cdfd62dcf9c7cb3ade06c33ea4ef7948a38ec3ad315
title: ApiFault Element
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-general-ref/tooling-api-objects-fault-set.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-general/tooling-api-objects-fault-set.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e37deb234086a2fe8076e2e10f27958830b68771b510884d19ea500667fc1e66
products:
  - Salesforce Platform
---

# ApiFault Element

An `ApiFault` element contains information about a fault that occurs when processing a service request.

The `ApiFault` element has the following properties.

## exceptionCode

- **Type**: fns:ExceptionCode
- **Description**: A code that characterizes the exception. The full list of exception codes is available in the Tooling API WSDL file for your org.

## exceptionMessage

- **Type**: string
- **Description**: The message text associated with the exception code.

## extendedErrorDetails

- **Type**: tns:ExtendedErrorDetails
- **Description**: Reserved for future use.

## upgradeURL

- **Type**: string
- **Description**: A URL giving the location for more information about the upgrade.

## upgradeMessage

- **Type**: string
- **Description**: Message text describing why an upgrade is needed.

## Tooling API Faults

The following API fault elements represent all the Tooling API faults that can occur. In API version 37.0 and later, these elements are in the Tooling API `fns` namespace (`fault.tooling.soap.sforce.com`).

- **ApiQueryFault**: The row and column numbers identifying where the problem occurred.
- **InvalidFieldFault**: An invalid field in a `retrieve()` or `query()` call.
- **InvalidIdFault**: A specified ID was invalid in a `setPassword()` or `resetPassword()` call.
- **InvalidNewPasswordFault**: The new password specified doesn’t conform to the org’s password requirements. Password requirements can include length, character mix, reuse of old passwords, and so on.
- **InvalidOldPasswordFault**: The password specified doesn’t match the old password.
- **InvalidQueryLocatorFault**: A problem in the `queryLocator` passed in a `queryMore()` call.
- **InvalidSObjectFault**: An invalid sObject in a `describeSObject()`, `describeSObjects()`, `describeLayout()`, `describeDataCategoryGroups()`, `describeDataCategoryGroupStructures()`, `create()`, `update()`, `retrieve()`, or `query()` call.
- **LoginFault**: An error occurred during the `login()` call.
- **MalformedQueryFault**: A problem in the `queryString` passed in a `query()` call.
- **MalformedSearchFault**: A problem in the `search` passed in a `search()` call.
- **UnexpectedErrorFault**: An unexpected error occurred. The error is not associated with any other API fault.
