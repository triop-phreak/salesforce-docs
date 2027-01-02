---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0ae326f9822c9045bbfaadc0fb9a3228ffc43e81c086101dd99380986595ccf
title: Step Section Visibility Criteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-step-section-visibility-criteria.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-step-section-visibility-criteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff3cdbb0c3b387498ffd8493e1e6dc2e71ff2e7a5e8721e4d0cc065afa3742b1
products:
  - Financial Services
---

# Step Section Visibility Criteria

Output representation of the visibility criteria for a step or a section within a step, including the list of trigger conditions and the logical expression that combines them.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`id`|String|ID of the visibility criteria that's configured for the step or the section. The visibility criteria includes a list of individual conditions and the logical expression that joins them.|Big, 67.0|67.0|
|`logicalExpression`|String|Logical expression that uses the zero-based index of entries in the `triggerConditions` list to combine individual rules.|Big, 67.0|67.0|
|`triggerConditions`|[Step Section Condition](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-step-section-condition.md)[]|List of conditions that control whether the step or the section appears on the screen.|Big, 67.0|67.0|

