---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16512092c178f6cf83230f14746c077a26c4760f70558b591bef0622e1a14b91
title: Promotion Tactic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-promotion-tactic.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-promotion-tactic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d28c311212080a48f2db0ede59c34169ab83afffcbea2f0fadc284b4b235bee
products:
  - Consumer Goods
---
# Promotion Tactic

This object contains only new fields. No fields carry over from the Base Data Model.

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`Name`|Stores the name of the promotion tactic.|Yes|
|`EndDate`|Stores the last day when the tactic is valid. The system counts only currently valid tactics.|Yes|
|`IsExcluded`|Marks a tactic as excluded, so that the system ignores it.|Yes|
|`PromotionId`|References the promotion that the tactic belongs to.|Yes|
|`PromotionTacticSpecId`|References the Promotion Tactic Specification, which is the tactic template. The system counts only tactics with an active template.|Yes|
|`StartDate`|Stores the first day when the tactic is valid. The system counts only currently valid tactics.|Yes|
