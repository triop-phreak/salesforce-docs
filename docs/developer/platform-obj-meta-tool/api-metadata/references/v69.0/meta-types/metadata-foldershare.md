---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c64f9e0a06233b00d7f6af9232d4431ff7e21dfaae189879d9b849101fdca02
title: FolderShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-foldershare.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-foldershare.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 269eb5f8dfd6ffe4664063e0e07b5ae979b1ecaf0df481542f022014f8748f14
products:
  - Salesforce Platform
---

# FolderShare

Represents the settings for enhanced analytics folder sharing. Users can control access to reports or dashboards by giving others Viewer, Editor, or Manager access to the folder that contains the report or dashboard.

**important:** During package installation, FolderShare for DashboardFolder and ReportFolder is ignored.

## File Suffix and Directory Location

FolderShare objects are stored in the `reports` and `dashboards` directories. For each report or dashboard folder it contains, there’s a metadata file named `FolderName-meta.xml`. The `FolderName-meta.xml` metadata file contains the metadata information for that folder, such as the `accessLevel`. For example, if the `reports` directory contains a reports folder named `myReportsFolder`, it also has a `myReportsFolder-meta.xml` file at the same level as `myReportsFolder`.

## Version

Introduced in API version 28.0.

## Fields

### accessLevel

- **Type:** FolderShareAccessLevel (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Specifies the combination of actions that can be taken on the folder.
- **Possible values:**
  - **View** — . User can run a report or refresh a dashboard, but can’t edit them. All users have at least Viewer access to report and dashboard folders that have been shared with them. (Some users can have administrative permissions that give them greater access.)
  - **EditAllContents** — . Users can view and modify the reports or dashboards in the folder, and move them to and from any other folders that they have equivalent access to.
  - **Manage** — . Users can do everything Viewers and Editors can do, plus control other users’ access to a folder.

### sharedTo

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies the user, group, or role that has the specified access level to the folder.

### sharedToType

- **Type:** FolderSharedToType (enumeration of type string)
- **Required:** Yes
- **Introduced:** API version 29.0
- **Description:** Required. Specifies the type of entity that the folder is shared with.
- **Possible values:**
  - **Group** — . Users in a specified public group have the specified access level to the folder.
  - **Manager** — . Available in API version 29.0 and later.
  - **ManagerAndSubordinatesInternal** — . Available in API version 29.0 and later.
  - **Role** — . Users with a specified role have the specified access level to the folder.
  - **RoleAndSubordinates** — . Users with a specified role, and users with a role subordinate to that role, have the specified access level to the folder. Only available when digital experiences is enabled for your org and Experience Cloud site users are created with external account roles other than a shared person account role.
  - **RoleAndSubordinatesInternal** — . Users with a specified role and users with a role subordinate to that role, except public portal users, have the specified access level to the folder.
  - **Organization** — . All internal users have the specified access level to the folder.
  - **Territory** — . Users in a specified territory have the specified access level to the folder.
  - **TerritoryAndSubordinates** — . Users in a specified territory, and users in territories subordinate to the specified territory, have the specified access level to the folder.
  - **AllPrmUsers** — . All PRM Portal users have the specified level of access to the folder.
  - **User** — . The specified individual user has the specified level of access to the folder.
  - **PartnerUser** — . The specified individual user of a partner portal has the specified level of access to the folder.
  - **AllCspUsers** — . All Customer Success Portal users have the specified level of access to the folder.
  - **CustomerPortalUser** — . The specified individual user of a customer portal has the specified level of access to the folder.
  - **PortalRole** — . Users with a specified role in a portal have the specified access level to the folder.
  - **PortalRoleAndSubordinates** — . Portal users with a specified role, and portal users with a role subordinate to that role, have the specified access level to the folder.

## Declarative Metadata Sample Definition

The following is an example of a FolderShare component for a dashboard folder:

```
<?xml version="1.0" encoding="UTF-8"?>
<DashboardFolder xmlns="http://soap.sforce.com/2006/04/metadata">
  <folderShares>
        <accessLevel>View</accessLevel>
        <sharedTo>R1</sharedTo>
        <sharedToType>Role</sharedToType>
    </folderShares>
</DashboardFolder>
```

Here’s an example of a FolderShare component for a report folder:

```
<?xml version="1.0" encoding="UTF-8"?>
<ReportFolder xmlns="http://soap.sforce.com/2006/04/metadata">
  <folderShares>
       <accessLevel>View</accessLevel>
        <sharedTo>R1</sharedTo>
        <sharedToType>Role</sharedToType>
    </folderShares>
</ReportFolder>
```

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

