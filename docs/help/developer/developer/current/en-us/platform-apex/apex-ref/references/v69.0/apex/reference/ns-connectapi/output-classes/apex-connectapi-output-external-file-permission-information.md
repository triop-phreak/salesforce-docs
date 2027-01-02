---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0049611e54a85b4d84a178fb5a1dd1ce3b10aca1e2574ec784dfe2386d660347
title: ConnectApi.ExternalFilePermissionInformation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-external-file-permission-information.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-external-file-permission-information.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2df1ff7560bd4e0706a272f9b951d69457060d2722f8f01ace1cc9153a993ae9
products:
  - Salesforce Platform
---

# ConnectApi.ExternalFilePermissionInformation

External file permission information.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`external​FilePermission​Types`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ContentHub​PermissionType`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-content-hub-permission-type.md#connectapicontenthubpermissiontype)>|Available permission types for the parent folder of the external file, or `null` for non-external files or when `includeExternalFilePermissionsInfo` is `false`.|39.0|
|`external​FilePermissions​Failure`|Boolean|`true` if the retrieval of external file information failed or if `includeExternalFilePermissionsInfo` is `false`; `false` otherwise.|39.0|
|`external​FilePermissions​InfoFailureReason`|String|Explanation of the failure if a failure occurred and `includeExternalFilePermissionsInfo` is `true`; `null` otherwise.|39.0|
|`external​FileSharing​Status`|[`ConnectApi.​ContentHub​ExternalItem​SharingType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicontenthubexternalitemsharingtype)|Sharing status for the external file. Values are:<ul><li>`DomainSharing`—File is shared with the domain.</li><li>`PrivateSharing`—File is private or shared only with individuals.</li><li>`PublicSharing`—File is publicly shared.</li></ul>Value is `null` for non-external files or when `includeExternalFilePermissionsInfo` is `false`.|39.0|
|`repository​PublicGroups`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​RepositoryGroupSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-repository-group-summary.md#connectapirepositorygroupsummary)>|Available public groups in the external repository or `null` for non-external files or when `includeExternalFilePermissionsInfo` is `false`.|39.0|

**See Also**  


-   [ConnectApi.AbstractRepositoryFile](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-abstract-repository-file.md)

