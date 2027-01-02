---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a98a50a29b0db3bce81e115aae187d6540e65f8dfb5a6ffe72ac266810022ee
title: Loyalty Management Receipt Scanner Kit Unlocked Package Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/loyalty-receipt-pkgcomp.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-pkgcomp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2522c75b2938b589bd831ac610dd2657271eadfb3bfd57560ab74cb919d4557
products:
  - Loyalty Management
---

# Loyalty Management Receipt Scanner Kit Unlocked Package Components

The Loyalty Management Receipt Scanner Kit unlocked package contains a set of components such as custom objects, fields, Apex classes, Lightning web components, and more to facilitate easier distribution of these bundled components.

|Required Editions|
|-----------------|
|Available in: all editions that have Loyalty Management enabled|

## Custom Objects

The package consists of custom objects that store the details of the scanned receipts.

|Object|What the Object Stores|
|------|----------------------|
|Receipt|Saves the details of the scanned and submitted receipts|
|Receipt Scanning Error|Saves the details of the errors that occur while scanning receipts.|

## Permission Set, List View, Page Layout, and Tab

The Receipt Scanning permission set enables loyalty program members to access the Receipt Scanning feature.

Loyalty program managers can review all submitted receipts on the Receipts tab on the Loyalty Management app. In Setup, the Receipt Scanning setting enables your loyalty program members to scan receipts on their Loyalty Management iOS and Android mobile apps, and to earn loyalty points for eligible items.

## Custom Settings

The package consists of a custom setting that stores the values that are required to connect Loyalty Management with an Optical Character Recognition (OCR) software.

|Setting|What the Setting Stores|
|-------|-----------------------|
|API Endpoint Details|The API Gateway endpoint URL that is used to access and interact with. The APIs, The bucket details that store the objects used in the AWS endpoint, The API Named Credential that provides the API Gateway endpoint’s URL, or The authentication settings for Salesforce to make callouts to AWS.|

## Custom Label

The package consists of a custom label that stores the values that are required to reward non-qualifying points.

|Setting|What the Setting Stores|
|-------|-----------------------|
|PrimaryNQPCurrencyName|This label stores the primary NQP currency name. To replace this currency name with your program’s primary NQP currency, from the Setup page, search and find **Custom Label**, and then edit and replace the label.|

## Apex Classes

The unlocked package contains Apex classes to run the Expense Analysis API and Receipt Status Updation API for submitted receipts, and to show the scan results on the Loyalty Management mobile app.

|Apex Class|What the Class Does|
|----------|-------------------|
|DMLManager|Manages Data Manipulation Language (DML) statements to insert, update, merge, delete, and restore data in Salesforce.|
|ExpenseAnalysis|Manages the request to process the uploaded receipt.|
|ProcessTransactionJournal|Creates transaction journals for each line item of a scanned receipt and calls the Rules Engine API to process the transaction journals.|
|ReceiptScanningConfigController|Manages the receipt scanning configuration.|
|ReceiptScanningControllerUtils|Manages the common functionality methods.|
|ReceiptScanningResponseWrapper|Analyzes the eligible and ineligible items in the receipt after a receipt is uploaded and returns a response of line items for the scanned receipt.|
|ReceiptStatusUpdate|Updates the status of receipts by sending REST requests to a specific location or endpoint.|
|ReceiptUpload|Manages the request to upload the receipt and creates a request to analyze the uploaded receipt.|
|ReceiptWrapper|Represents the data structure of an AWS response.|
|RulesEngineResponseWrapper|Analyzes the response returned from the Rules Engine API that includes transaction journal details.|

## Custom Metadata Types

The unlocked package contains custom metadata types to create and store the objects and fields related to receipt scanning.

|Custom Metadata Type|What the Custom Metadata Type Does|Examples|
|--------------------|----------------------------------|--------|
|Accepted Date Format|Represents the configuration of the accepted date format and the store name fields related to the receipt.|26/02/2022|
|Required Receipt Fields|Represents the configuration of the mandatory fields to be captured from a scanned receipt.|Receipt Date|
|Receipt Scanning|Represents the configuration details related to the receipt scanning feature.|Confidence score, named credential, receipt scanning activity, and show ineligible receipt items|

## Apex Trigger

The unlocked package contains apex triggers to update the status of a receipt and to automatically assign the Receipt Scanning permission set to Experience Cloud users.

|Apex Trigger|What the Apex Trigger Does|
|------------|--------------------------|
|ReceiptUpdateTrigger|Creates transaction journals, and processes the journals by using the Rule Engine API.|
|UserReceiptScanTrigger|Automatically assigns the Receipt Scanning permission set to all the Experience Cloud profile users, after the admin installs the unlocked package. For existing loyalty program members, the admin has to manually assign the Receipt Scanning permission set to the members’ Experience Cloud users.|

## Customizations

Admins can customize their receipt scanning implementation by extending the component provided by the Loyalty Management Receipt Scanner Kit unlocked package. The admin can add additional checks that decide which elements must be available in a receipt for it to be eligible to be rewarded.


## Example

-   Apex classes

    -   ReceiptScanningResponseWrapper
    -   ReceiptScanningControllerUtils
    -   receiptScanningDetail
    -   Eligible Item Identifier Field custom metadata type

