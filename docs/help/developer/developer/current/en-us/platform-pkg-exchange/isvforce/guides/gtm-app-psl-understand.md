---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4de5749028bb509d7751db134751ca6f368ef9e3c2f9f7f3c7d4426a992c8584
title: Understand Permission Set Licenses
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/gtm-app-psl-understand.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/gtm-app-psl-understand.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 717a74b1ffe76fa87d5a60dffbeb38935bf9746727ba0cce9fe7ac5f81a32e49
products:
  - AppExchange
---

# Understand Permission Set Licenses

Permission set licenses (PSLs) allow you to create tiered licensing models with custom permissions that you can distribute in your packages. The PSLs available for the Go-To-Market (GTM) app extend the Salesforce Permission Set License type. Using PSLs, you can define PSLDs within your packages, provision them to subscribers, and allow subscriber admins to administer package access.

Partner permission set license definitions (PSLDs) are defined in second generation package (2GP) metadata and are surfaced in subscriber orgs upon package install. Subscriber admins assign partner defined PSLs the same way they assign [Salesforce PSLs](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_overview.htm&language=en_US&type=5).

## Prerequisites and Restrictions

PSLs can be added in net new packages. You can't publish a package version with permission set license definitions (PSLD) if the previous version does not have PSLs.

-   The package must be 2GP.
-   Only US-based subscribers are able to purchase PSLs.
-   PSLs can be sold to paid production orgs, not sandboxes.

## Permission Set License Definition Metadata Type and Usage

For detailed information, see [PermissionSetLicenseDefinition](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_permissionsetlicensedefinition.htm).

## Example Permission Set License Definitions

The following examples show different approaches to creating PSLDs.

-   **Base.permissionSetLicenseDefinition-meta.xml**

    Use this example to create a PSL that allows access to the unlicensed components of the package, using \<componentAccess>Namespace\</componentAccess>. In addition to allowing component access, this PSL allows users to receive read access to the Widget__c custom object, which requires a license to access. You can only assign this PSL to internal users.

    ```nolang
    <?xml version="1.0" encoding="UTF-8"?>
    <PermissionSetLicenseDefinition xmlns="http://soap.sforce.com/2006/04/metadata">
        <customObjects>
            <name>Widget__c</name>
            <allowRead>true</allowRead>
            <allowCreate>false</allowCreate>
            <allowUpdate>false</allowUpdate>
            <allowDelete>false</allowDelete>
        </customObjects>
        <componentAccess>Namespace</componentAccess>
        <defaultTrialLicenseCount>10</defaultTrialLicenseCount>
        <defaultTrialLengthInDays>30</defaultTrialLengthInDays>
        <label>Base</label>
        <userLicenseRestrictions>${internal}</userLicenseRestrictions>
    </PermissionSetLicenseDefinition>
    ```

-   **Widget.permissionSetLicenseDefinition-meta.xml**

    Use this PSL to give assigned users full CRUD access to the Widget__c custom object. Since component access is none, it does not allow access to the unlicensed components in the package namespace and requires namespace access to be assigned. The assigned user must have a PSL with component access.

    ```nolang
    <?xml version="1.0" encoding="UTF-8"?>
    <PermissionSetLicenseDefinition xmlns="http://soap.sforce.com/2006/04/metadata">
        <customObjects>
            <name>Widget__c</name>
            <allowRead>true</allowRead>
            <allowCreate>true</allowCreate>
            <allowUpdate>true</allowUpdate>
            <allowDelete>true</allowDelete>
        </customObjects>
        <componentAccess>None</componentAccess>
        <defaultTrialLicenseCount>10</defaultTrialLicenseCount>
        <defaultTrialLengthInDays>30</defaultTrialLengthInDays>
        <label>Widget</label>
        <userLicenseRestrictions>${internal}</userLicenseRestrictions>
    </PermissionSetLicenseDefinition>
    ```

-   **BikeCard.permissionSetLicenseDefinition-meta.xml**

    Similar to the Widget PermissionSetLicenseDefinition, this example doesn't allow full component access to the package. It allows the user to be assigned the ViewBikeCard custom permission.

    ```nolang
    <?xml version="1.0" encoding="UTF-8"?>
    <PermissionSetLicenseDefinition xmlns="http://soap.sforce.com/2006/04/metadata">
        <customPermissions>
            <name>ViewBikeCard</name>
        </customPermissions>
        <componentAccess>None</componentAccess>
        <defaultTrialLicenseCount>10</defaultTrialLicenseCount>
        <defaultTrialLengthInDays>30</defaultTrialLengthInDays>
        <label>BikeCard</label>
        <userLicenseRestrictions>${internal}</userLicenseRestrictions>
    </PermissionSetLicenseDefinition>
    ```


## Component Access

Namespace component access works like PackageLicense with a key difference: it allows access to unlicensed components in the entire namespace. In order for users to have any package access or be assigned PSLs in the package the user must have a PSL with component access assigned to them.

For PSL-licensed packages, PackageLicenses can't be used to grant package access and aren't created for subscribers. A PSL with Namespace component access replaces the PackageLicense.

PSLs with component access of "None" allow access to only licensed components in the namespace that the PSL references explicitly.

## Licensed and Unlicensed Components

PSL-based packages can specify certain custom permissions and custom objects as "Licensed". This means that for a user to receive access to that component, they must have a license assigned that explicitly allows access. Namespace component access within a PSL isn't sufficient for receiving access to licensed components.

To give users access to licensed components, explicitly include those components in a permission set license (PSL) definition. For example, BikeCard.permissionSetLicenseDefinition-meta.xml gives users full create, read, update, and delete (CRUD) access to the licensed ViewBikeCard custom permission when they have the PSL assigned. The base component access license doesn't grant access to ViewBikeCard because the permission metadata specifies that ViewBikeCard requires a license.

## Using Licensed and Unlicensed Permissions

We recommend flagging custom permissions and custom objects as Requires License if you want to monetize them separately from other parts of your package or they represent a premium feature in your package. Anything you want to include in your base tier should remain unlicensed, which means that having the base Component Access PSL grants access to those components.

If you have an object or permission that represents a premium feature in your package, you can sell your base PSLs with component access but put your premium components in a separate PSL to monetize separately.

## Custom PSL Categories

The `userLicenseRestrictions` field in a PSLD uses predefined categories to control which types of users can be assigned a given PSL. Categories map to the underlying user licenses in a subscriber org, and fall into two broad groups: internal users (those who log in directly to the Salesforce org) and external users (those who access the org through Experience Cloud sites). By setting `userLicenseRestrictions` on a PSLD, you can precisely scope each tier of your licensing model. For example, you can limit a PSL to internal platform users only, or make a separate PSL available exclusively to partner community members. This ensures that the right features reach the right audience without granting unintended access across user types.

| Name                                      | Description                                                                                                                                                                       | API Name                     |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| All Internal Users                        | All users who can log in to the Salesforce org. Doesn't include Experience Cloud users.                                                                                           | \${internal}                 |
| Internal Platform Users                   | Internal users who are able to log in to the Salesforce org with basic platform access. Includes Salesforce Platform, which is often sold by ISV partners as an OEM user license. | \${platform}                 |
| All External Customer and Partner Members | All users who access Experience Cloud sites with a member-based user license.                                                                                                     | \${communities}              |
| All External Customer and Partner Logins  | All users who access Experience Cloud sites with a login-based user license.                                                                                                      | \${communitiesLogin}         |
| External Customer Members                 | Users who access business-to-consumer Experience Cloud sites with a standard member-based user license. Includes Customer Community and Customer Community Plus.                  | \${customerCommunities}      |
| External Customer Logins                  | Users who access business-to-consumer Experience Cloud sites with a standard login-based user license. Includes Customer Community Login and Customer Community Plus Login.       | \${customerCommunitiesLogin} |
| External Partner Members                  | Users who access business-to-business Experience Cloud sites with a partner member-based user license. Includes Partner Community and Channel Account.                            | \${partnerCommunity}         |
| External Partner Logins                   | Users who access business-to-business Experience Cloud sites with a partner login-based user license. Includes Partner Community Login.                                           | \${partnerCommunityLogin}    |


## How Many PSLs Should My Package Contain?

Your package namespace needs at least one PSLD, which is a component access PSL. We also recommend including PSLDs that represent tiers of access to the package. Beyond that, keep in mind that subscriber admins must assign permission set licenses to users, so including many granular PSLs may cause overhead for subscribers to use your package.

## Updating PermissionSetLicenseDefinition After Release

The behavior of manageability rules fall into three categories:

-   **Allowed** - the change is allowed and is applied on package upgrade
-   **Blocked** - the change is disallowed and blocked at the time of package version creation
-   **Allowed but not applied on upgrade** - the change is allowed but not applied during package upgrade for existing subscribers

**Allowed:**

-   Adding new licensed permissions or objects to a PSLD
-   Adding a new PSLD
-   Modifying the label of a PermissionSetLicenseDefinition
-   Adding a new CRUD piece for a custom object in a PSLD. For example: adding update when read was already in place
-   Modifying the UserLicenseRestrictions in a PermissionSetLicenseDefinition

**Blocked:**

-   Modifications to ComponentAccess
-   Removing a PermissionSetLicenseDefinition from package metadata
-   Renaming a PermissionSetLicenseDefinition, label updates are allowed
-   Making a previously unlicensed object or permission licensed

**Allowed but not applied on upgrade:**

-   Removing custom objects from a PSLD
-   Removing custom permissions from a PSLD

## Developer Setup and Packaging Prerequisites

Scratch orgs used to build or test PSL packages must enable the PartnerLicensingAndProvisioningPlatform feature in project-scratch-def.json. Without it, creating a licensed custom permission fails when the package version is created because you don't have permission to create licensed custom permissions.

## How PSLDs Surface in the PBO for Product Mapping

After you release a package version that contains PermissionSetLicenseDefinitions (PSLDs) and the package passes the AgentExchange Security Review, the PSLDs automatically appear in your PBO on the Partner Permission Set License object. You don't need to take any manual steps to move a PSLD from the package into the PBO.

## Provisioning and Testing PSLs

To provision licenses from the CLI, using the [sf license provision command](https://developer.salesforce.com/docs/platform/isvforce/guide/cli-reference-unified.md), install the license management plugin: [github.com/salesforcecli/plugin-license-management](https://github.com/salesforcecli/plugin-license-management). The provision commands aren't included in the base CLI and don't appear in the command list without it.

PSL provisioning requires a namespaced scratch org in order to provision the PSLs.

**See Also**  


-   [Permission Set License](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_overview.htm&language=en_US&type=5)
-   [PermissionSetLicenseDefinition](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_permissionsetlicensedefinition.htm)
-   [License Management Plugin](https://github.com/salesforcecli/plugin-license-management)

