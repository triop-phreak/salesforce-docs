---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6062e23c99f28289e404a2a40f9d935b68fe7e0a72ec2d1bf29a6df5ca807a9d
title: call(action, args)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fsccomplaintmanagement/apex-fsccomplaintmanagement-complaintmgmthelper-call.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fsccomplaintmanagement-complaintmgmthelper-call.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64a0b12c14a349a808fa8fc17e8c12b919ce7a320d2a1b8258b3cc6f1f39d5b8
products:
  - Financial Services
---

# `call(action, args)`

This method calls one of the available `ComplaintMgmtHelper` actions and passes arguments to that action.

## Signature

`public Object call(String action, Map<String, Object> args)`

## Parameters

- _action_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      The action to call. The value must be one of the following actions:

      -   _callCreateComplaintApi_ — Prepares data for and calls the [ConnectApi.ComplaintMgmtRequestInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/apex_connectapi_input_complaint_mgmt.htm) method and its sub-representations.
      -   _convertUploadedDocuments_ — Converts uploaded document data to list format.
      -   _getBasePath_ — Returns the URL path prefix of the current site or an empty string if none. See [getPathPrefix()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_sites.htm#apex_System_Site_getPathPrefix).
      -   _sortList_ — Sorts a list.
      -   _validateTimeRange_ — Checks if the start time is before the end time.

- _args_

    - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm), Object>

      The arguments passed to the corresponding action. All actions require input, output, and options arguments, but these can be empty if the action doesn’t use them. Values listed here are for the input argument.

      -   _callCreateComplaintApi_ — Accepts data in these keys: AccountId, arguments, AssessmentId, AuthorizationProof, CaseReason, Description, Documents, Email, FinAccountsMasterList, FinancialAccount, FromTime, ParticipantId, PreferredCommunicationMode, Priority, ProductType, ShouldInclInRegulatoryRpt, SourceType, Status, Subject, SubType, TillTime, Type.
      -   _convertUploadedDocuments_ — Accepts uploaded document data in either List\<Object\> or Map\<String, Object\> format.
      -   _getBasePath_ — No input is needed.
      -   _sortList_ — Accepts a list in List\<Object\> or String format under an unorderedList key.
      -   _validateTimeRange_ — Accepts start and end times in FromTime and TillTime keys.

## Return Value

Type: Map\<String, Object>

The return values of the corresponding action, returned in the output argument.

-   _callCreateComplaintApi_ — Returns data in a result key with these keys under it: caseId, caseNumber, and publicComplaintId.
-   _convertUploadedDocuments_ — Returns uploaded document data in List\<Object\> format under a Documents key and the size of the list in a DocumentsListSize key.
-   _getBasePath_ — Returns the URL path prefix of the current site in a BasePath key.
-   _sortList_ — Returns a sorted list under a sortedList key.
-   _validateTimeRange_ — Returns a result key with a value of Valid or Invalid.

## Usage

To use this method in an Integration Procedure, specify the class in the Remote Class property, the action in the Remote Method property, and the arguments in the Additional Input property.

