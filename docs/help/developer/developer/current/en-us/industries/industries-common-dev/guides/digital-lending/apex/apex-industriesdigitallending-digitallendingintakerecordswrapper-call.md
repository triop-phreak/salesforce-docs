---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f71d508d924cc9a5282d1ffa9d80fe259091eee12c31b7f4d6268a22e16d29a0
title: call(action, args)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/apex/apex-industriesdigitallending-digitallendingintakerecordswrapper-call.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-industriesdigitallending-digitallendingintakerecordswrapper-call.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61e4eeea779a019332f01f019f5104d0bfeb2be5e27ece18d87f9fcc9f8e48f3
products:
  - Industry Solutions
---

# `call(action, args)`

This method invokes one of the available `DigitalLendingIntakeRecordsWrapper` actions and passes arguments to the action.

## Signature

`public Object call(String action, Map<String, Object> args)`

## Parameters

- _action_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    Action to call. Valid values are:

    - `saveSelectedProposal`— Accepts an application form product ID and an application form product proposal ID. Updates a proposal's `SelectedBy` field with the `applicant` value and returns whether the update was successful.
    - `setDocumentTypeValues`—Accepts a list of document type labels and returns a list of active document type IDs along with the label.
    - `setActiveDataUsePurposeValues`—Accepts a list of data use purpose IDs and returns list of active data use purposes from the input list.
    - `deleteFileFromRecycleBin`— Accepts a content document ID, deletes the content document from recycle bin, and returns a `success` boolean value.
    - `getCommonDataUsePurposesPerSource`— Accepts data use purposes eligible for each applicant and returns the data use purposes per source or application form product.
    - `validateUploadedDocuments`— Accepts document block which is a list of uploaded documents. Returns `Yes` if multiple documents of same document type are uploaded. Returns No if maximum one document is uploaded for each document type required by the application.

- _args_

  - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string), Object>

    First three keys must be input, output, and options. The required keys under input depend on the method the action invokes. All actions require input, output, and options arguments, but these can be empty if the action doesn’t use them.

    - _saveSelectedProposal_

      - _applicationFormProductId_ — The `applicationFormProductId` argument of the action being called.
      - _proposalId_ — The `proposalId` argument of the action being called.
      - _isSelected_ — The `isSelected` argument of the action being called.

    - _setDocumentTypeValues_

      - _docTypeLabel_ — List of document type labels separated by a comma.

    - _setActiveDataUsePurposeValues_

      - _dataUsePurposeId_ — List of data use purpose IDs separated by a comma.

    - _validateUploadedDocuments_

      - _DocumentBlock_ — List of uploaded documents.

    - _deleteFileFromRecycleBin_

      - _relatedContentDocumentId_ — The `relatedContentDocumentId` argument of the action being called.

    - _getCommonDataUsePurposesPerSource_

      - _ProcessApplicantRecords_ — The `ProcessApplicantRecords` argument of the action being called.

## Return Value

Type: Map\<String, Object>

Returns values of the corresponding action as described in the Parameters section above.

## Usage

To use this method in an Integration Procedure, specify the class in the` Remote Class` property, the action in the `Remote Method` property, and the arguments in the `Additional Input` property.
