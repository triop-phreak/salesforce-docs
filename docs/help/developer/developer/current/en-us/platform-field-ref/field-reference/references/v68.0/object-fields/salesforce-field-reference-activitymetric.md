---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 719a79486b417fcf4c491d960b71ea9f43bb76afbccefe58cf79281fc163c1e6
title: ActivityMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-activitymetric.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-activitymetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fab4ef65574fd101aecd00cc8c15d01e75a85cd20ca1475129c517d40857d0e7
products:
  - Salesforce Platform
---

# ActivityMetric

Represents activities that were added to Salesforce automatically by Einstein Activity Capture and manually by users.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ActivityMetric](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_activitymetric.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BaseId`|Parent ID|reference| |18| | |
|`BaseType`|Parent Type|string| |80| | |
|`FirstCallDateTime`|First Call Date|datetime| | | | |
|`FirstEmailDateTime`|First Email Date|datetime| | | | |
|`Id`|Activity Metric ID|id| |18| | |
|`InactiveDays`|Inactive Days|int|9| | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastActivityDateLastModDate`|Update Date for Last Activity Date|datetime| | | | |
|`LastActivityDateTime`|Last Activity Date|datetime| | | | |
|`LastCallDateLastModDate`|Update Date for Last Call Date|datetime| | | | |
|`LastCallDateTime`|Last Call Date|datetime| | | | |
|`LastEmailDateLastModDate`|Update Date for Last Email Date|datetime| | | | |
|`LastEmailDateTime`|Last Email Date|datetime| | | | |
|`LastEmailReceivedDateLastModDate`|Update Date for Last Email Received Date|datetime| | | | |
|`LastEmailReceivedDateTime`|Last Email Received Date|datetime| | | | |
|`LastEmailSentDateLastModDate`|Update Date for Last Email Sent Date|datetime| | | | |
|`LastEmailSentDateTime`|Last Email Sent Date|datetime| | | | |
|`LastEventDateLastModDate`|Update Date for Last Event Date|datetime| | | | |
|`LastEventDateTime`|Last Event Date|datetime| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastTaskDateLastModDate`|Update Date for Last Task Date|datetime| | | | |
|`LastTaskDateTime`|Last Task Date|datetime| | | | |
|`NextActivityDateLastModDate`|Update Date for Next Activity Date|datetime| | | | |
|`NextActivityDateTime`|Next Activity Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

