---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b050507a7a7519eaa4f305ea257e8065303abc7f6e87957b3dfb490a9f5d518
title: DocGenPermsAndAccessChecksService Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/apex/reference/ns-industries-docgen/docgenpermsandaccesschecksservice/apex-class-industries-docgen-docgenpermsandaccesschecksservice.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/apex-class-industries-docgen-docgenpermsandaccesschecksservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15534fa43d8b2d28ad12babf23e91e2d40e31f3a925310ad3371986734cd7685
products:
  - Salesforce Contracts
---

# DocGenPermsAndAccessChecksService Class

The `DocGenPermsAndAccessChecksService` class contains methods to check permissions and settings related to document generation and integration features.

## Namespace

[industries_docgen](https://developer.salesforce.com/docs/revenue/clm-developer/apex-namespace-industries-docgen.md)

## Example


```apex
industries_docgen.DocGenPermsAndAccessChecksService.isDesigner(UserInfo.getOrganizationId(), userInfo.getUserId(), 'DocGenDesigner');
industries_docgen.DocGenPermsAndAccessChecksService.isRuntimeUser(UserInfo.getOrganizationId(), userInfo.getUserId(), 'DocGenRuntimeUser');
industries_docgen.DocGenPermsAndAccessChecksService.isRuntimeCCUser(UserInfo.getOrganizationId(), userInfo.getUserId(),'DocGenRuntimeCCUser');
```

This Apex code sample checks whether a user has specific docgen permissions.

-   **[DocGenPermsAndAccessChecksService Methods](#docgenpermsandaccesschecksservice-methods)**  


## DocGenPermsAndAccessChecksService Methods

The following are methods for `DocGenPermsAndAccessChecksService`.

-   **[hasDocGenMetadataSetting(orgId, orgPreference)](#hasdocgenmetadatasettingorgid-orgpreference)**  


    Checks whether the DocGen metadata setting is enabled for the org (`true`) or not (`false`).

-   **[hasDocGenOrgPerm(orgId, orgPermission)](#hasdocgenorgpermorgid-orgpermission)**  


    Checks whether the org has the DocGen permission (`true`) or not (`false`).

-   **[hasMS365IntegrationSettingOrgPerm(orgId, orgPermission)](#hasms365integrationsettingorgpermorgid-orgpermission)**  


    Checks whether the org has a Microsoft 365 integration setting permission enabled (`true`) or not (`false`).

-   **[hasOmnistudioOrgPerm(orgId, orgPermission)](#hasomnistudioorgpermorgid-orgpermission)**  


    Checks whether the org has Omnistudio permission enabled (`true`) or not (`false`).

-   **[isDesigner(orgId, userId, userPerm)](#isdesignerorgid-userid-userperm)**  


    Checks whether the user has designer permissions enabled (`true`) or not (`false`).

-   **[isRuntimeCCUser(orgId, userId, userPerm)](#isruntimeccuserorgid-userid-userperm)**  


    Checks whether the user has runtime customer community user permissions (`true`) or not (`false`).

-   **[isRuntimeUser(orgId, userId, userPerm)](#isruntimeuserorgid-userid-userperm)**  


    Checks whether the user has runtime user permissions (`true`) or not (`false`).


### `hasDocGenMetadataSetting(orgId, orgPreference)`

Checks whether the DocGen metadata setting is enabled for the org (`true`) or not (`false`).

#### Signature

`public static Boolean hasDocGenMetadataSetting(String orgId, String orgPreference)`



#### Parameters

-   **_orgId_**: Type: String ID of the org.
-   **_orgPreference_**: Type: String Name of the DocGen metadata setting.

#### Return Value

Type: Boolean

### `hasDocGenOrgPerm(orgId, orgPermission)`

Checks whether the org has the DocGen permission (`true`) or not (`false`).

#### Signature

`public static Boolean hasDocGenOrgPerm(String orgId, String orgPermission)`



#### Parameters

-   **_orgId_**: Type: String ID of the org.
-   **_orgPermission_**: Type: String Name of the permission.

#### Return Value

Type: Boolean

### `hasMS365IntegrationSettingOrgPerm(orgId, orgPermission)`

Checks whether the org has a Microsoft 365 integration setting permission enabled (`true`) or not (`false`).

#### Signature

`public static Boolean hasMS365InetgrationSettingOrgPerm(String orgId, String orgPermission)`



#### Parameters

-   **_orgId_**: Type: String ID of the org.
-   **_orgPermission_**: Type: String Name of the permission.

#### Return Value

Type: Boolean

### `hasOmnistudioOrgPerm(orgId, orgPermission)`

Checks whether the org has Omnistudio permission enabled (`true`) or not (`false`).

#### Signature

`public static Boolean hasOmnistudioOrgPerm(String orgId, String orgPermission)`



#### Parameters

-   **_orgId_**: Type: String ID of the org.
-   **_orgPermission_**: Type: String Name of the Omnistudio permission.

#### Return Value

Type: Boolean

### `isDesigner(orgId, userId, userPerm)`

Checks whether the user has designer permissions enabled (`true`) or not (`false`).

#### Signature

`public static Boolean isDesigner(String orgId, String userId, String userPerm)`



#### Parameters

-   **_orgId_**: Type: String ID of the org.
-   **_userId_**: Type: String ID of the user.
-   **_userPerm_**: Type: String Name of the user permission to check for designer status.

#### Return Value

Type: Boolean

### `isRuntimeCCUser(orgId, userId, userPerm)`

Checks whether the user has runtime customer community user permissions (`true`) or not (`false`).

#### Signature

`public static Boolean isRuntimeCCUser(String orgId, String userId, String userPerm)`



#### Parameters

-   **_orgId_**: Type: String ID of the org.
-   **_userId_**: Type: String ID of the user.
-   **_userPerm_**: Type: String Name of the user permission to check for runtime customer community user status.

#### Return Value

Type: Boolean

### `isRuntimeUser(orgId, userId, userPerm)`

Checks whether the user has runtime user permissions (`true`) or not (`false`).

#### Signature

`public static Boolean isRuntimeUser(String orgId, String userId, String userPerm)`



#### Parameters

-   **_orgId_**: Type: String ID of the org.
-   **_userId_**: Type: String ID of the user.
-   **_userPerm_**: Type: String Name of the user permission to check for runtime user status.

#### Return Value

Type: Boolean

