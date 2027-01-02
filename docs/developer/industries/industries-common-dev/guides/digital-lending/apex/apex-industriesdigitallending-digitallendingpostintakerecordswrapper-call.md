---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1abc3e92bd393413206bcc1ab71329d9aeb47b5095a5cb5e1d2412755133e138
title: call(action, args)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/apex/apex-industriesdigitallending-digitallendingpostintakerecordswrapper-call.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-industriesdigitallending-digitallendingpostintakerecordswrapper-call.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02e226da4229624c39c9b9e85176ed38c3abafc53bacb7cdf518fe5f757c1b69
products:
  - Industry Solutions
---

# `call(action, args)`

This method calls one of the available `DigitalLendingPostIntakeRecordsWrapper` actions and passes arguments to the action.

## Signature

`public Object call(String action, Map<String, Object> args)`

## Parameters

- _action_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    Action to call. Valid values are:

    - `getApplicantDetails`— Accepts an `applicationFormProductId` property and retrieves applicant details of all the applicants associated to the application form.
    - `getApplicantProfile`— Accepts an `applicationFormProductId` property and retrieves applicant profile information of all the applicants associated to the application form.
    - `getOffersForApplicant`— Accepts an `applicationFormProductId` property and retrieves offer details.
    - `getSellerItem`—Accepts an `applicationFormProductId` property and retrieves seller item information.
    - `saveOfferForApplicant`— Accepts an `applicationFormProductId` property and an offer ID to create a new offer. The new offer is set to final and selected by the lender, with the rest of the offer details matching the offer passed as an argument. Returns a `success` boolean variable.
    - `callGetLoanDocumentsApi`—Accepts an `applicationFormProductId` property and retrieves loan documents related to it.
    - `callCreateOfferApi`— Accepts an `applicationFormProductId` property, term, amount, and rate, and creates a new offer. Returns a boolean value indicating if the operation was successful.
    - `canUserEditReadOnlyRecords`—Returns a boolean value indicating whether the current user has permission to edit read-only records (`true`) or not (`false`).

- _args_

  - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string), Object>

    First three keys must be input, output, and options. The required keys under input depend on the method the action invokes. All actions require input, output, and options arguments, but these can be empty if the action doesn’t use them.

    - _getApplicantDetails_

      - _recordId_ — The `applicationFormProductId` argument of the action that’s called.

    - _getApplicantProfile_

      - _recordId_ — The `applicationFormProductId` argument of the action that’s called.

    - _getOffersForApplicant_

      - _recordId_ — The `applicationFormProductId` argument of the action that’s called.

    - _getSellerItem_

      - _recordId_ — The `applicationFormProductId` argument of the action that’s called.

    - _saveOfferForApplicant_

      - _recordId_ — The `applicationFormProductId` argument of the action that’s called.
      - _offerId_ — The `applicationFormProductProposalId` argument of the action that’s called.

    - _callGetLoanDocumentsApi_

      - _recordId_ — The `applicationFormProductId` argument of the action that’s called.

    - _callCreateOfferApi_

      - _recordId_ — The `applicationFormProductId` argument of the action that’s called.
      - _term_ — The loan term argument of the action that’s called.
      - _recommendedAmount_ — The loan amount argument of the action that’s called.
      - _rate_ — The loan interest rate argument of the action that’s called.

## Return Value

Type: Map\<String, Object>

Returns values of the corresponding action as described in the Parameters section above.

## Usage

To use this method in an integration procedure, specify the class in the `Remote Class` property, the action in the `Remote Method` property, and the arguments in the `Additional Input` property.
