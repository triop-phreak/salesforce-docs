---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b96da71a8fb97a04832dfad61fc8fb83a2eefaef3b5aecc5563a720031ca531
title: CspTrustedSite
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-csptrustedsite.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-csptrustedsite.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 91bc355b4cc3fa6ddc3400d90cbdf2091a72b56e2c5c9c51316de3080f91bcba
products:
  - Salesforce Platform
---

# CspTrustedSite

Represents a trusted URL. For each CspTrustedSite, you can specify Content Security Policy (CSP) directives and permissions policy directives. Each CSP directive allows Lightning components, third-party APIs, and WebSocket connections to access a resource type from the trusted URL. If the Permissions-Policy HTTP header is enabled, each permissions policy directive grants the trusted URL access to a browser feature. In API version 58.0 and earlier, CspTrustedSite included only CSP directives and was referred to as CSP Trusted Sites in Salesforce Setup. Available in API version 39.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CspTrustedSite](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_csptrustedsite.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CanAccessCamera`|camera|boolean| | | | |
|`CanAccessMicrophone`|microphone|boolean| | | | |
|`Context`|CSP Context|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`DeveloperName`|API Name|string| |80| | |
|`EndpointUrl`|URL|string| |255| | |
|`Id`|Trusted URL ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsApplicableToConnectSrc`|connect-src (scripts)|boolean| | | | |
|`IsApplicableToFontSrc`|font-src (fonts)|boolean| | | | |
|`IsApplicableToFrameSrc`|frame-src (iframe content)|boolean| | | | |
|`IsApplicableToImgSrc`|img-src (images)|boolean| | | | |
|`IsApplicableToMediaSrc`|media-src (audio and video)|boolean| | | | |
|`IsApplicableToStyleSrc`|style-src (stylesheets)|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

