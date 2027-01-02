---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1e643682cb840946d775453c7a02046b5894e773b280d42b595c107ed8035c9
title: ContentDistribution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contentdistribution.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contentdistribution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ec432027721ea7f5c8ea191b55fc4830c0ab052e05439d1a45e572425bc25b4
products:
  - Salesforce Platform
---

# ContentDistribution

Represents information about sharing a document externally. This object is available in API version 32.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContentDistribution](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentdistribution.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContentDocumentId`|Content Document ID|reference| |18| | |
|`ContentDownloadUrl`|File Download Link|string| |256| | |
|`ContentVersionId`|Content Version ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DistributionPublicUrl`|External Link|string| |256| | |
|`ExpiryDate`|Expiration Date|datetime| | | | |
|`FirstViewDate`|First Viewed|datetime| | | | |
|`Id`|Content Delivery ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastViewDate`|Last Viewed|datetime| | | | |
|`Name`|Content Delivery Name|string| |100| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Password`|Password|string| |36| | |
|`PdfDownloadUrl`|PDF Download Link|string| |256| | |
|`PreferencesAllowOriginalDownload`|Allow Download in Original Format|boolean| | | | |
|`PreferencesAllowPDFDownload`|Allow Download as PDF|boolean| | | | |
|`PreferencesAllowViewInBrowser`|Allow View in the Browser|boolean| | | | |
|`PreferencesExpires`|Content Delivery Expires|boolean| | | | |
|`PreferencesLinkLatestVersion`|Content Delivery Opens Latest Version|boolean| | | | |
|`PreferencesNotifyOnVisit`|Notify Me of First View or Download|boolean| | | | |
|`PreferencesNotifyRndtnComplete`|Email when Preview Images are Ready|boolean| | | | |
|`PreferencesPasswordRequired`|Require Password to Access Content|boolean| | | | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`ViewCount`|View Count|int|9| | | |

