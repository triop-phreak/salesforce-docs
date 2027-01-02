---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41c12306cc9281c41d8d4a828fd3805f2b33f0af4630e213efcc19f63c694f24
title: ExternalSocialAccount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-externalsocialaccount.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-externalsocialaccount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97cf5c6fb8fda1d7a66d3a35110729cc97111272f191e741f512e7b244968061
products:
  - Salesforce Platform
---

# ExternalSocialAccount

Represents a managed social media account on a social network such as Facebook or Twitter. This object is available in API version 29.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ExternalSocialAccount](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_externalsocialaccount.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AuthorizedBy`|Authorized by|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataSourceId`|Data Source Id|string| |255| | |
|`DefaultResponseAccountId`|Managed Social Account ID|reference| |18| | |
|`DeveloperName`|Name|string| |80| | |
|`ExternalAccountId`|External Account Id|string| |255| | |
|`ExternalPictureURL`|Provider External Picture URL|url| |255| | |
|`Id`|Managed Social Account ID|id| |18| | |
|`IsActive`|Is Active Account|boolean| | | | |
|`IsAuthenticated`|Is Account Authenticated|boolean| | | | |
|`IsCaseCreationEnabled`|Is Case Creation Enabled|boolean| | | | |
|`IsDataSourceActive`|Active Data Source|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`ProfileUrl`|Profile URL|url| |255| | |
|`Provider`|Social Network|picklist| |255| | |
|`ProviderUserId`|Provider User Id|string| |255| | |
|`RuleId`|Rule Id|string| |255| | |
|`SocialPropertyId`|Social Property Id|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TopicId`|Topic Profile Id|string| |255| | |
|`UniqueName`|Unique Name|string| |255| | |
|`Username`|Username|string| |255| | |

