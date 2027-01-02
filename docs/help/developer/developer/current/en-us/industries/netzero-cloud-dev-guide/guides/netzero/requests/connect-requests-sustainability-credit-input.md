---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30f7d55826c1c10271b80ed16c0beca8203bd0e9532c51b39ec00b7111a8be02
title: Sustainability Credit Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/requests/connect-requests-sustainability-credit-input.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-requests-sustainability-credit-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e66bc910d35378f07ffaf11ca73da527ba0b6ad74a5e885cfb5097735a8907a5
products:
  - Net Zero
---

# Sustainability Credit Input

Input representation of the sustainability credit associated with the carbon credit project.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`costPerUnit`|Double|The cost of the credits for each unit of emissions.|Optional|57.0|
|`crbnCreditProjectId`|String|The carbon credit project that's associated with the sustainability credit.|Required|57.0|
|`creditsIssueDate`|String|The date when the credits were issued.|Optional|57.0|
|`creditsPurchased`|Double|The credits that are purchased by the organization.|Required|57.0|
|`creditsRetiredDate`|String|The date when the credits are retired from the registry.|Optional|57.0|
|`creditsUnit`|String|The unit of measure for the credits.|Required|57.0|
|`description`|String|The description of the carbon credit project.|Optional|57.0|
|`externalIdentifier`|String|The external identifier of the data that is imported for the carbon credit project.|Required|57.0|
|`purchaseDate`|String|The date when the sustainability credits were purchased.|Optional|57.0|
|`status`|String|Specifies the status of the sustainability credit.<br/>Possible values are:<br/><ul><li>`Retired`</li><li>`Transferred`</li><li>`HeldbySeller`</li></ul>|Optional|57.0|
|`sustainabilityPurchaseId`|String|The sustainability purchase record that's associated with the purchase of sustainability credits, such as carbon credits.|Required|57.0|
|`vintageYear`|String|The year when the sustainability credits were issued.|Optional|57.0|

