---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fbfa26fb5cdd67dfde1a67a4bb2214a4f58e6fc4a691261eed55806163b79114
title: Promotion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/sp9-promotion-copy-workflow/sp9-promotion-workflow.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sp9-promotion-workflow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28987c7e79e900097f43e16ea9465d9e4aa651d4addc4da51edc00f0b71cdbcd
products:
  - Consumer Goods
---

# Promotion

This document describes the list of `Workflow Step Rules` that must be provided from the core. This section provides information about the `mapValues`.

## loadPromotionBOForCopy2

-   Description: Loads a promotion for copy.
-   Classname: Promotion2BoApiCopyCoreWorkflowSteps
-   Method: `loadPromotionBOForCopy`

|Property|Description|Required or Optional|
|--------|-----------|--------------------|
|`.Id`|SFDC ID or External ID for the promotion.|Required|

If the promotion template of the promotion doesn’t have the `Copyable` flag set to `true`, this rule displays an exception.

## loadTacticsLOForCopy2

-   Description: Loads promotion tactic list.
-   Classname: Promotion2BoApiCopyCoreWorkflowSteps
-   Method: `loadTacticsLOForCopy`

|Property|Description|Required or Optional|
|--------|-----------|--------------------|
|`.Id`|SFDC ID or External ID for the Promotion.|Required|

If the promotion template of the promotion doesn’t have `Tactics` as part of the Copied Components, this rule doesn’t work. This workflow step loads the tactics LO using the existing readLOTactics method.

## loadCategoryShareLO2

-   Description: Loads category shares for a promotion.
-   Classname: Promotion2BoApiCopyCoreWorkflowSteps
-   Method: `loadCategoryShareLO`

|Property|Description|Required or Optional|
|--------|-----------|--------------------|
|`.Id`|SFDC ID or External ID for the Promotion.|Required|

## loadPromotionAttachmentsForCopy2

-   Description: Loads promotion attachments if specified.
-   Classname: Promotion2BoApiCopyCoreWorkflowSteps
-   Method: `loadPromotionAttachmentsForCopy`

|Property|Description|Required or Optional|
|--------|-----------|--------------------|
|`.Id`|SFDC ID or External ID for the Promotion.|Required|
|`.CopyAttachments`|Boolean flag. If enabled, attachments are loaded. If false, do nothing.|Optional|

