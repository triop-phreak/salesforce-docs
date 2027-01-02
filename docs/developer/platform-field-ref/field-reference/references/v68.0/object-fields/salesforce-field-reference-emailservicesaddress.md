---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18a3a028e7171397af9a043629fbe730e9196bff10d3f98f2008c031b770b939
title: EmailServicesAddress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-emailservicesaddress.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-emailservicesaddress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2759faa80e77af7cee71d68afa987414af60f4a6903e98b8c3a542cffa4b55f3
products:
  - Salesforce Platform
---

# EmailServicesAddress

An email service address.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [EmailServicesAddress](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_emailservicesaddress.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AuthorizedSenders`|Accept Email From|textarea| |4000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Email Address Name|string| |25| | |
|`DkimRequiredDomains`|DKIM Required Domains|textarea| |4000| | |
|`EmailDomainName`|Email address domain|string| |255| | |
|`FunctionId`|Email Service ID|reference| |18| | |
|`Id`|Email Services Address ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LocalPart`|Email address|string| |64| | |
|`RunAsUserId`|User ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

