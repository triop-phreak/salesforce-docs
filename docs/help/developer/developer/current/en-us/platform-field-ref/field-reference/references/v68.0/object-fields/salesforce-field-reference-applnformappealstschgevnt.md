---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 648a24a63943ecb0d558009d9dbd02f61905075c05aa6e4dc1250cfdb5ad1fb7
title: ApplnFormAppealStsChgEvnt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-applnformappealstschgevnt.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-applnformappealstschgevnt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb32743ffd856c0e441e662ad449987a116f1f767a2939700792916b9db1b9d9
products:
  - Salesforce Platform
---

# ApplnFormAppealStsChgEvnt

Notifies subscribers of changes to the status of an appeal filed against a Financial Assistance Program. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ApplnFormAppealStsChgEvnt in the *Agentforce Health Developer Guide* and *Agentforce Life Sciences Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AppealIdentifier`|Appeal Identifier|string| |255| | |
|`AppealStatus`|Appeal Status|picklist| |255| | |
|`ApplicationFormIdentifier`|Application Form Identifier|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventCreationDateTime`|Event Creation Date Time|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`ReplayId`|Replay ID|string| |1000| | |

