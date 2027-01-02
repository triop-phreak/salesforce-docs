---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0966a6cab9a249b23cc92c90d4c65bf872cb0c1c3bbccaec2ccb9d3b96deae69
title: call(action, args)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-disputemanagement/apex-disputemanagement-disputemgmthelper-call.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-disputemanagement-disputemgmthelper-call.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eefbf66cee0add42d871b87fb8473002457484ed417f6d1e60e22fbfdb2ed7f4
products:
  - Financial Services
---

# `call(action, args)`

This method calls one of the available `DisputeMgmtHelper` actions and passes arguments to that action.

## Signature

`public Object call(String action, Map<String, Object> args)`

## Parameters

- _action_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      The action to call. The value must be one of the following actions:

      -   _containsCardTransactions_ — Returns `true` if any transactions contain `transactionCode` values.
      -   _convertUploadedDocuments_ — Converts uploaded document data to list format.
      -   _createDisputeItemMerchAlert_ — Creates a merchant alert based on a Case ID for disputed transactions and batch data.
      -   _deleteAssessmentResponses_ — Deletes the assessment responses related to the specified Assessment ID.
      -   _filterTransactions_ — Separates transactions into different lists based on the deflection outcome.
      -   _generateRequestGuid_ — Creates a GUID for the dispute request.
      -   _getAlertStatusDetails_ — Returns merchant alert data related to the specified Case ID.
      -   _getDisputeBatchDetails_ — Returns dispute and batch data related to the specified Case ID.
      -   _getPayloadForRetry_ — Returns the input list in a SelectedTransactions list.
      -   _raiseDispute_ — Assembles transaction dispute data, creates objects related to the transaction dispute, and returns summary data.
      -   _segregateTransactions_ — Separates transactions according to the enrichment provider, either Plaid or Consumer Clarity.
      -   _setDisputedTransactions_ — Converts transaction data in String format to a list.
      -   _setTransactions_ — Adds enrichment provider data, either Plaid or Consumer Clarity, to the list of transactions, and cleans up errors in the data.
      -   _updateDisputedTransactionsAfterEnrichment_ — Updates the list of disputed transactions after enrichment provider data is added.
      -   _validateDisputedTransactions_ — Checks the disputed amounts for errors.

- _args_

    - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm), Object>

      The arguments passed to the corresponding action. All actions require input, output, and options arguments, but these can be empty if the action doesn’t use them. Values listed here are for the input argument.

      -   _containsCardTransactions_, _segregateTransactions_, _setTransactions_ — Accepts a `SelectedTransactions` list.
      -   _convertUploadedDocuments_ — Accepts uploaded document data in either List\<Object\> or Map\<String, Object\> format.
      -   _createDisputeItemMerchAlert_ — Accepts `caseId`, `batchId`, and `batchStatus` values.
      -   _deleteAssessmentResponses_ — Accepts an `assessmentId`.
      -   _filterTransactions_, _validateDisputedTransactions_ — Accepts a `DisputedTransactions` list.
      -   _generateRequestGuid_ — No input is needed.
      -   _getAlertStatusDetails_, _getDisputeBatchDetails_ — Accepts a `caseId`.
      -   _getPayloadForRetry_ — Accepts a list of transactions.
      -   _raiseDispute_ — Accepts under input: 

          -   `AccountId`, `AssessmentId`, `FinancialAccountId`, `Type`, `SubType`, and `Description` values to be written to a Dispute object
          -   `HasValidTransactions`, `HasInvalidTransactions`, `HasClearForWriteOffTransactions`, and `IsAllTransactionResolved` boolean values
          -   `ResolvedTransactions` and `SelectedTransactions` lists
      -   _setDisputedTransactions_ — Accepts `SelectedTransactions` data in either Map\<String, Object\> or String format.
      -   _updateDisputedTransactionsAfterEnrichment_ — Accepts `DisputedTransactions`, `ResolvedTransactions`, and `CurrentDisputedAmount` lists.

## Return Value

Type: Map\<String, Object>

The return values of the corresponding action, returned in the output argument.

-   _containsCardTransactions_ — Returns `true` in a `containsCardTransactions` key if any transactions contain `transactionCode` values.
-   _convertUploadedDocuments_ — Returns uploaded document data in List\<Object\> format under a `Documents` key and the size of the list in a `DocumentsListSize` key.
-   _createDisputeItemMerchAlert_, _deleteAssessmentResponses_ — Returns no output.
-   _filterTransactions_ — Returns under output:

    -   Transaction lists under the `DisputedTransactions`, `ValidTransactions`, `ClearForWriteOffTransactions`, and `InvalidTransactions` keys
    -   `HasValidTransactions`, `HasInvalidTransactions`, and `HasClearForWriteOffTransactions` keys with values of `true` or `false`
-   _generateRequestGuid_ — Returns a `RequestGuid` key with a GUID for the dispute request as its value.
-   _getAlertStatusDetails_ — Returns a `disputesItemsMerchantAlerts` list, a `disputeItems` list, and `batchId` and `batchStatus` values.
-   _getDisputeBatchDetails_ — Returns `disputeId`, `batchId`, and `batchStatus` values.
-   _getPayloadForRetry_ — Returns the input list in a SelectedTransactions list.
-   _raiseDispute_ — Returns an `apiResponse` key with `caseId`, `caseNumber`, and `svcCatalogRequestId` keys under it.
-   _segregateTransactions_ — Returns a list of transaction data for each enrichment provider under the `PlaidTransactions` and `ConsumerClarityTransactions` keys.
-   _setDisputedTransactions_ — Returns a list of transaction data under the `DisputedTransactions` key.
-   _setTransactions_ — Returns a list of transaction data under the `DisputedTransactions` key. For each transaction, it adds a `ProviderName` to specify the enrichment provider and other merchant-related information such as `MerchantName`, `Category`, and `Address`.
-   _updateDisputedTransactionsAfterEnrichment_ — Returns a list of transaction data under the `DisputedTransactionsAfterEnrichment` key.
-   _validateDisputedTransactions_ — Returns the keys `NegativeDisputeAmountError`, `DisputeAmountGreaterError`, and `InvalidDisputeAmountError` with values of `true` or `false`.

## Usage

To use this method in an Integration Procedure, specify the class in the Remote Class property, the action in the Remote Method property, and the arguments in the Additional Input property.

