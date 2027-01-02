---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca8ed7795b1eab2aa040c1d3260f9caea9a0fab35eacb4dbccbae792b028fcf4
title: ContentHub Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-contenthub-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62cc94e806a954cc85dc76c02b849272460066b45701dd9f6d9f1ce9b150d1b3
products:
  - Salesforce Platform
---

# ContentHub Class

Access Files Connect repositories and their files and folders.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## ContentHub Methods

These methods are for `ContentHub`. All methods are static.

Use `ContentHub` methods to work with Files Connect repositories.

-   **[addRepositoryItem(repositoryId, repositoryFolderId, file)](#addrepositoryitemrepositoryid-repositoryfolderid-file)**  


    Add a repository item.

-   **[addRepositoryItem(communityId, repositoryId, repositoryFolderId, file)](#addrepositoryitemcommunityid-repositoryid-repositoryfolderid-file)**  


    Add a repository item in an Experience Cloud site.

-   **[addRepositoryItem(repositoryId, repositoryFolderId, file, fileData)](#addrepositoryitemrepositoryid-repositoryfolderid-file-filedata)**  


    Add a repository item, including the binary file.

-   **[addRepositoryItem(communityId, repositoryId, repositoryFolderId, file, fileData)](#addrepositoryitemcommunityid-repositoryid-repositoryfolderid-file-filedata)**  


    Add a repository item, including the binary file, in an Experience Cloud site.

-   **[getAllowedItemTypes(repositoryId, repositoryFolderId)](#getalloweditemtypesrepositoryid-repositoryfolderid)**  


    Get the item types that the context user is allowed to create in the repository folder.

-   **[getAllowedItemTypes(repositoryId, repositoryFolderId, filter)](#getalloweditemtypesrepositoryid-repositoryfolderid-filter)**  


    Get the item types, filtered by type, that the context user is allowed to create in the repository folder.

-   **[getAllowedItemTypes(communityId, repositoryId, repositoryFolderId)](#getalloweditemtypescommunityid-repositoryid-repositoryfolderid)**  


    Get the item types that the context user is allowed to create in the repository folder in an Experience Cloud site.

-   **[getAllowedItemTypes(communityId, repositoryId, repositoryFolderId, filter)](#getalloweditemtypescommunityid-repositoryid-repositoryfolderid-filter)**  


    Get the item types, filtered by type, that the context user is allowed to create in the repository folder in an Experience Cloud site.

-   **[getFilePreview(repositoryId, repositoryFileId, formatType)](#getfilepreviewrepositoryid-repositoryfileid-formattype)**  


    Get a repository file preview.

-   **[getFilePreview(repositoryId, repositoryFileId, formatType, startPageNumber, endPageNumber)](#getfilepreviewrepositoryid-repositoryfileid-formattype-startpagenumber-endpagenumber)**  


    Get a page or page range of a repository file preview.

-   **[getFilePreview(communityId, repositoryId, repositoryFileId, formatType)](#getfilepreviewcommunityid-repositoryid-repositoryfileid-formattype)**  


    Get a repository file preview in an Experience Cloud site.

-   **[getFilePreview(communityId, repositoryId, repositoryFileId, formatType, startPageNumber, endPageNumber)](#getfilepreviewcommunityid-repositoryid-repositoryfileid-formattype-startpagenumber-endpagenumber)**  


    Get a page or page range of a repository file preview in an Experience Cloud site.

-   **[getItemType(repositoryId, repositoryItemTypeId)](#getitemtyperepositoryid-repositoryitemtypeid)**  


    Get information about an item type associated with a repository.

-   **[getItemType(communityId, repositoryId, repositoryItemTypeId)](#getitemtypecommunityid-repositoryid-repositoryitemtypeid)**  


    Get information about an item type associated with a repository in an Experience Cloud site.

-   **[getPreviews(repositoryId, repositoryFileId)](#getpreviewsrepositoryid-repositoryfileid)**  


    Get information about a repository file’s supported previews.

-   **[getPreviews(communityId, repositoryId, repositoryFileId)](#getpreviewscommunityid-repositoryid-repositoryfileid)**  


    Get information about a repository file’s supported previews in an Experience Cloud site.

-   **[getRepositories()](#getrepositories)**  


    Get a list of repositories.

-   **[getRepositories(communityId)](#getrepositoriescommunityid)**  


    Get a list of repositories in an Experience Cloud site.

-   **[getRepositories(pageParam, pageSize)](#getrepositoriespageparam-pagesize)**  


    Get a page of repositories.

-   **[getRepositories(communityId, pageParam, pageSize)](#getrepositoriescommunityid-pageparam-pagesize)**  


    Get a page of repositories in an Experience Cloud site.

-   **[getRepository(repositoryId)](#getrepositoryrepositoryid)**  


    Get a repository.

-   **[getRepository(communityId, repositoryId)](#getrepositorycommunityid-repositoryid)**  


    Get a repository in an Experience Cloud site.

-   **[getRepositoryFile(repositoryId, repositoryFileId)](#getrepositoryfilerepositoryid-repositoryfileid)**  


    Get a repository file.

-   **[getRepositoryFile(repositoryId, repositoryFileId, includeExternalFilePermissionsInfo)](#getrepositoryfilerepositoryid-repositoryfileid-includeexternalfilepermissionsinfo)**  


    Get a repository file with or without permissions information.

-   **[getRepositoryFile(communityId, repositoryId, repositoryFileId)](#getrepositoryfilecommunityid-repositoryid-repositoryfileid)**  


    Get a repository file in an Experience Cloud site.

-   **[getRepositoryFile(communityId, repositoryId, repositoryFileId, includeExternalFilePermissionsInfo)](#getrepositoryfilecommunityid-repositoryid-repositoryfileid-includeexternalfilepermissionsinfo)**  


    Get a repository file with or without permissions information in an Experience Cloud site.

-   **[getRepositoryFolder(repositoryId, repositoryFolderId)](#getrepositoryfolderrepositoryid-repositoryfolderid)**  


    Get a repository folder.

-   **[getRepositoryFolder(communityId, repositoryId, repositoryFolderId)](#getrepositoryfoldercommunityid-repositoryid-repositoryfolderid)**  


    Get a repository folder in an Experience Cloud site.

-   **[getRepositoryFolderItems(repositoryId, repositoryFolderId)](#getrepositoryfolderitemsrepositoryid-repositoryfolderid)**  


    Get repository folder items.

-   **[getRepositoryFolderItems(communityId, repositoryId, repositoryFolderId)](#getrepositoryfolderitemscommunityid-repositoryid-repositoryfolderid)**  


    Get repository folder items in an Experience Cloud site.

-   **[getRepositoryFolderItems(repositoryId, repositoryFolderId, pageParam, pageSize)](#getrepositoryfolderitemsrepositoryid-repositoryfolderid-pageparam-pagesize)**  


    Get a page of repository folder items.

-   **[getRepositoryFolderItems(communityId, repositoryId, repositoryFolderId, pageParam, pageSize)](#getrepositoryfolderitemscommunityid-repositoryid-repositoryfolderid-pageparam-pagesize)**  


    Get a page of repository folder items in an Experience Cloud site.

-   **[updateRepositoryFile(repositoryId, repositoryFileId, file)](#updaterepositoryfilerepositoryid-repositoryfileid-file)**  


    Update the name of a repository file.

-   **[updateRepositoryFile(repositoryId, repositoryFileId, file, fileData)](#updaterepositoryfilerepositoryid-repositoryfileid-file-filedata)**  


    Update the content of a repository file.

-   **[updateRepositoryFile(communityId, repositoryId, repositoryFileId, file)](#updaterepositoryfilecommunityid-repositoryid-repositoryfileid-file)**  


    Update the name of a repository file in an Experience Cloud site.

-   **[updateRepositoryFile(communityId, repositoryId, repositoryFileId, file, fileData)](#updaterepositoryfilecommunityid-repositoryid-repositoryfileid-file-filedata)**  


    Update the content of a repository file in an Experience Cloud site.


### `addRepositoryItem(repositoryId, repositoryFolderId, file)`

Add a repository item.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RepositoryFolderItem addRepositoryItem(String repositoryId, String repositoryFolderId, ConnectApi.ContentHubItemInput file)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFolderId_

    - : Type: String

      The ID of the repository folder.

- _file_

    - : Type: [`ConnectApi.ContentHubItemInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-content-hub-item.md#connectapicontenthubiteminput)

      The item type ID and fields of the item type.

#### Return Value

Type: [`ConnectApi.RepositoryFolderItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-folder-item.md#connectapirepositoryfolderitem)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

#### Example

This example creates a file without binary content (metadata only) in a Google Drive repository folder. After the file is created, we show the file’s ID, name, description, external URL, and download URL.


```apex
final String gDriveRepositoryId = '0XCxx00000000ODGAY', gDriveFolderId = 'folder:0B0lTys1KmM3sSVJ2bjIzTGFqSWs';

final ConnectApi.ContentHubItemInput newItem = new ConnectApi.ContentHubItemInput();
newItem.itemTypeId = 'document'; //see getAllowedTypes for any file item types available for creation/update
newItem.fields = new List<ConnectApi.ContentHubFieldValueInput>();

//Metadata: name field
final ConnectApi.ContentHubFieldValueInput fieldValueInput = new ConnectApi.ContentHubFieldValueInput();
fieldValueInput.name = 'name';
fieldValueInput.value = 'new folder item name.txt';
newItem.fields.add(fieldValueInput);

//Metadata: description field
final ConnectApi.ContentHubFieldValueInput fieldValueInputDesc = new ConnectApi.ContentHubFieldValueInput();
fieldValueInputDesc.name = 'description';
fieldValueInputDesc.value = 'It does describe it';
newItem.fields.add(fieldValueInputDesc);

final ConnectApi.RepositoryFolderItem newFolderItem = ConnectApi.ContentHub.addRepositoryItem(gDriveRepositoryId, gDriveFolderId, newItem);
final ConnectApi.RepositoryFileSummary newFile = newFolderItem.file;
System.debug(String.format('New file - id: \'\'{0}\'\', name: \'\'{1}\'\', description: \'\'{2}\'\' \n external URL: \'\'{3}\'\', download URL: \'\'{4}\'\'', new String[]{ newFile.id, newFile.name, newFile.description, newFile.externalDocumentUrl, newFile.downloadUrl}));
```

**See Also**  


-   [setTestAddRepositoryItem(repositoryId, repositoryFolderId, file, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestaddrepositoryitemrepositoryid-repositoryfolderid-file-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `addRepositoryItem(communityId, repositoryId, repositoryFolderId, file)`

Add a repository item in an Experience Cloud site.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RepositoryFolderItem addRepositoryItem(String communityId, String repositoryId, String repositoryFolderId, ConnectApi.ContentHubItemInput file)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFolderId_

    - : Type: String

      The ID of the repository folder.

- _file_

    - : Type: [`ConnectApi.ContentHubItemInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-content-hub-item.md#connectapicontenthubiteminput)

      The item type ID and fields of the item type.

#### Return Value

Type: [`ConnectApi.RepositoryFolderItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-folder-item.md#connectapirepositoryfolderitem)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestAddRepositoryItem(communityId, repositoryId, repositoryFolderId, file, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestaddrepositoryitemcommunityid-repositoryid-repositoryfolderid-file-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `addRepositoryItem(repositoryId, repositoryFolderId, file, fileData)`

Add a repository item, including the binary file.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RepositoryFolderItem addRepositoryItem(String repositoryId, String repositoryFolderId, ConnectApi.ContentHubItemInput file, ConnectApi.BinaryInput fileData)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFolderId_

    - : Type: String

      The ID of the repository folder.

- _file_

    - : Type: [`ConnectApi.ContentHubItemInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-content-hub-item.md#connectapicontenthubiteminput)

      The item type ID and fields of the item type.

- _fileData_

    - : Type: [`ConnectApi.BinaryInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md#connectapibinaryinput)

      The binary file.

#### Return Value

Type: [`ConnectApi.RepositoryFolderItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-folder-item.md#connectapirepositoryfolderitem)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

#### Example

This example creates a file with binary content and metadata in a Google Drive repository folder. After the file is created, we show the file’s ID, name, description, external URL, and download URL.


```apex
final String gDriveRepositoryId = '0XCxx00000000ODGAY', gDriveFolderId = 'folder:0B0lTys1KmM3sSVJ2bjIzTGFqSWs';

final ConnectApi.ContentHubItemInput newItem = new ConnectApi.ContentHubItemInput();
newItem.itemTypeId = 'document'; //see getAllowedTypes for any file item types available for creation/update
newItem.fields = new List<ConnectApi.ContentHubFieldValueInput>();

//Metadata: name field
Final String newFileName = 'new folder item name.txt';
final ConnectApi.ContentHubFieldValueInput fieldValueInput = new ConnectApi.ContentHubFieldValueInput();
fieldValueInput.name = 'name';
fieldValueInput.value = newFileName;
newItem.fields.add(fieldValueInput);

//Metadata: description field
final ConnectApi.ContentHubFieldValueInput fieldValueInputDesc = new ConnectApi.ContentHubFieldValueInput();
fieldValueInputDesc.name = 'description';
fieldValueInputDesc.value = 'It does describe it';
newItem.fields.add(fieldValueInputDesc);

//Binary content
final Blob newFileBlob = Blob.valueOf('awesome content for brand new file');
final String newFileMimeType = 'text/plain';
final ConnectApi.BinaryInput fileBinaryInput = new ConnectApi.BinaryInput(newFileBlob, newFileMimeType, newFileName);

final ConnectApi.RepositoryFolderItem newFolderItem = ConnectApi.ContentHub.addRepositoryItem(gDriveRepositoryId, gDriveFolderId, newItem, fileBinaryInput);
final ConnectApi.RepositoryFileSummary newFile = newFolderItem.file;
System.debug(String.format('New file - id: \'\'{0}\'\', name: \'\'{1}\'\', description: \'\'{2}\'\' \n external URL: \'\'{3}\'\', download URL: \'\'{4}\'\'', new String[]{ newFile.id, newFile.name, newFile.description, newFile.externalDocumentUrl, newFile.downloadUrl}));
```

**See Also**  


-   [setTestAddRepositoryItem(repositoryId, repositoryFolderId, file, fileData, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestaddrepositoryitemrepositoryid-repositoryfolderid-file-filedata-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `addRepositoryItem(communityId, repositoryId, repositoryFolderId, file, fileData)`

Add a repository item, including the binary file, in an Experience Cloud site.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RepositoryFolderItem addRepositoryItem(String communityId, String repositoryId, String repositoryFolderId, ConnectApi.ContentHubItemInput file, ConnectApi.BinaryInput fileData)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFolderId_

    - : Type: String

      The ID of the repository folder.

- _file_

    - : Type: [`ConnectApi.ContentHubItemInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-content-hub-item.md#connectapicontenthubiteminput)

      The item type ID and fields of the item type.

- _fileData_

    - : Type: [`ConnectApi.BinaryInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md#connectapibinaryinput)

      The binary file.

#### Return Value

Type: [`ConnectApi.RepositoryFolderItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-folder-item.md#connectapirepositoryfolderitem)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestAddRepositoryItem(communityId, repositoryId, repositoryFolderId, file, fileData, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestaddrepositoryitemcommunityid-repositoryid-repositoryfolderid-file-filedata-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getAllowedItemTypes(repositoryId, repositoryFolderId)`

Get the item types that the context user is allowed to create in the repository folder.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ContentHubAllowedItemTypeCollection getAllowedItemTypes(String repositoryId, String repositoryFolderId)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFolderId_

    - : Type: String

      The ID of the repository folder.

#### Return Value

Type: [`ConnectApi.ContentHubAllowedItemTypeCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-content-hub-allowed-item-type-collection.md#connectapicontenthuballoweditemtypecollection)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetAllowedItemTypes(repositoryId, repositoryFolderId, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetalloweditemtypesrepositoryid-repositoryfolderid-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getAllowedItemTypes(repositoryId, repositoryFolderId, filter)`

Get the item types, filtered by type, that the context user is allowed to create in the repository folder.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ContentHubAllowedItemTypeCollection getAllowedItemTypes(String repositoryId, String repositoryFolderId, ConnectApi.ConnectContentHubItemType filter)`



#### Parameters

**_repositoryId_**

Type: String

The ID of the repository.

**_repositoryFolderId_**

Type: String

The ID of the repository folder.

**_filter_**

Type: [`ConnectApi.ContentHubItemType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicontenthubitemtype)

Item types. Values are:

-   `Any`—Includes files and folders.
-   `FilesOnly`—Includes files only.
-   `FoldersOnly`—Includes folders only.

#### Return Value

Type: [`ConnectApi.ContentHubAllowedItemTypeCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-content-hub-allowed-item-type-collection.md#connectapicontenthuballoweditemtypecollection)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

#### Example

This example calls `getAllowedItemTypes(repositoryId, repositoryFolderId, ConnectApi.ContentHubItemType.FilesOnly)` to get the first `ConnectApi.ContentHubItemTypeSummary.id` of a file. The context user can create allowed files in a repository folder in the external system.


```apex
final ConnectApi.ContentHubAllowedItemTypeCollection allowedItemTypesColl = ConnectApi.ContentHub.getAllowedItemTypes(repositoryId, repositoryFolderId, ConnectApi.ContentHubItemType.FilesOnly);
final List<ConnectApi.ContentHubItemTypeSummary> allowedItemTypes = allowedItemTypesColl.allowedItemTypes;
string allowedFileItemTypeId = null;
if(allowedItemTypes.size() > 0){
   ConnectApi.ContentHubItemTypeSummary allowedItemTypeSummary = allowedItemTypes.get(0);
   allowedFileItemTypeId = allowedItemTypeSummary.id;
}
```

**See Also**  


-   [setTestGetAllowedItemTypes(repositoryId, repositoryFolderId, filter, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetalloweditemtypesrepositoryid-repositoryfolderid-filter-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getAllowedItemTypes(communityId, repositoryId, repositoryFolderId)`

Get the item types that the context user is allowed to create in the repository folder in an Experience Cloud site.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ContentHubAllowedItemTypeCollection getAllowedItemTypes(String communityId, String repositoryId, String repositoryFolderId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFolderId_

    - : Type: String

      The ID of the repository folder.

#### Return Value

Type: [`ConnectApi.ContentHubAllowedItemTypeCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-content-hub-allowed-item-type-collection.md#connectapicontenthuballoweditemtypecollection)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetAllowedItemTypes(communityId, repositoryId, repositoryFolderId, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetalloweditemtypescommunityid-repositoryid-repositoryfolderid-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getAllowedItemTypes(communityId, repositoryId, repositoryFolderId, filter)`

Get the item types, filtered by type, that the context user is allowed to create in the repository folder in an Experience Cloud site.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ContentHubAllowedItemTypeCollection getAllowedItemTypes(String communityId, String repositoryId, String repositoryFolderId, ConnectApi.ConnectContentHubItemType filter)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_repositoryId_**

Type: String

The ID of the repository.

**_repositoryFolderId_**

Type: String

The ID of the repository folder.

**_filter_**

Type: [`ConnectApi.ContentHubItemType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicontenthubitemtype)

Item types. Values are:

-   `Any`—Includes files and folders.
-   `FilesOnly`—Includes files only.
-   `FoldersOnly`—Includes folders only.

#### Return Value

Type: [`ConnectApi.ContentHubAllowedItemTypeCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-content-hub-allowed-item-type-collection.md#connectapicontenthuballoweditemtypecollection)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetAllowedItemTypes(communityId, repositoryId, repositoryFolderId, filter, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetalloweditemtypescommunityid-repositoryid-repositoryfolderid-filter-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFilePreview(repositoryId, repositoryFileId, formatType)`

Get a repository file preview.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.FilePreview getFilePreview(String repositoryId, String repositoryFileId, ConnectApi.FilePreviewFormat formatType)`



#### Parameters

**_repositoryId_**

Type: String

The ID of the repository.

**_repositoryFileId_**

Type: String

The ID of the repository file.

**_formatType_**

Type: [`ConnectApi.FilePreviewFormat`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifilepreviewformat)

Specifies the format of the file preview. Values are:

-   `Audio`—Preview format is MP3.
-   `Jpg`—Preview format is JPG.
-   `Pdf`—Preview format is PDF.
-   `Svg`—Preview format is compressed SVG.
-   `Thumbnail`—Preview format is 240 x 180 PNG.
-   `ThumbnailBig`—Preview format is 720 x 480 PNG.
-   `ThumbnailTiny`—Preview format is 120 x 90 PNG.
-   `Video`—Preview format is MP4.

PDF previews are available for files of type DOC, DOCX, PPT, PPTX, TEXT, XLS, and XLSX. SVG files are generated on demand.

If you’re concerned that feature-rich SVG previews don’t work in your org, choose alternative file previews. To use JPG file previews, enter `general` in the Quick Find box in Setup. Select General Settings, and then select **Display alternative file previews**.

#### Return Value

Type: [`ConnectApi.FilePreview`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-file-preview.md#connectapifilepreview)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

#### Example

This example calls `getFilePreview(repositoryId, repositoryFileId, ConnectApi.FilePreviewFormat.Thumbnail)` to get the thumbnail format preview along with its respective URL and number of thumbnail renditions. For each thumbnail format, we show every rendition URL available.


```apex
final String gDriveRepositoryId = '0XCxx00000000ODGAY', gDriveFileId =
'document:1-zcA1BaeoQbo2_yNFiHCcK6QJTPmOke-kHFC4TYg3rk';final ConnectApi.FilePreview filePreview =
ConnectApi.ContentHub.getFilePreview(gDriveRepositoryId, gDriveFileId,
ConnectApi.FilePreviewFormat.Thumbnail);System.debug(String.format('Preview - URL: \'\'{0}\'\', format: \'\'{1}\'\', nbr of
renditions for this format: {2}', new String[]{ filePreview.url,
filePreview.format.name(),String.valueOf(filePreview.previewUrls.size())}));for(ConnectApi.FilePreviewUrl filePreviewUrl : filePreview.previewUrls){
   System.debug('-----> Rendition URL: ' + filePreviewUrl.previewUrl);
}
```

**See Also**  


-   [setTestGetFilePreview(repositoryId, repositoryFileId, formatType, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetfilepreviewrepositoryid-repositoryfileid-formattype-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFilePreview(repositoryId, repositoryFileId, formatType, startPageNumber, endPageNumber)`

Get a page or page range of a repository file preview.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.FilePreview getFilePreview(String repositoryId, String repositoryFileId, ConnectApi.FilePreviewFormat formatType, Integer startPageNumber, Integer endPageNumber)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFileId_

    - : Type: String

      The ID of the repository file.

- _formatType_

    - : Type: [`ConnectApi.FilePreviewFormat`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifilepreviewformat)

      Specifies the format of the file preview. Values are:

      -   `Audio`—Preview format is MP3.
      -   `Jpg`—Preview format is JPG.
      -   `Pdf`—Preview format is PDF.
      -   `Svg`—Preview format is compressed SVG.
      -   `Thumbnail`—Preview format is 240 x 180 PNG.
      -   `ThumbnailBig`—Preview format is 720 x 480 PNG.
      -   `ThumbnailTiny`—Preview format is 120 x 90 PNG.
      -   `Video`—Preview format is MP4.

      PDF previews are available for files of type DOC, DOCX, PPT, PPTX, TEXT, XLS, and XLSX. SVG files are generated on demand.

      If you’re concerned that feature-rich SVG previews don’t work in your org, choose alternative file previews. To use JPG file previews, enter `general` in the Quick Find box in Setup. Select General Settings, and then select **Display alternative file previews**.

- _startPageNumber_

    - : Type: Integer

      The starting page number in the range of file preview URLs.

- _endPageNumber_

    - : Type: Integer

      The ending page number in the range of file preview URLs.

#### Return Value

Type: [`ConnectApi.FilePreview`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-file-preview.md#connectapifilepreview)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFilePreview(repositoryId, repositoryFileId, formatType, startPageNumber, endPageNumber, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetfilepreviewrepositoryid-repositoryfileid-formattype-startpagenumber-endpagenumber-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFilePreview(communityId, repositoryId, repositoryFileId, formatType)`

Get a repository file preview in an Experience Cloud site.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.FilePreview getFilePreview(String communityId, String repositoryId, String repositoryFileId, ConnectApi.FilePreviewFormat formatType)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFileId_

    - : Type: String

      The ID of the repository file.

- _formatType_

    - : Type: [`ConnectApi.FilePreviewFormat`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifilepreviewformat)

      Specifies the format of the file preview. Values are:

      -   `Audio`—Preview format is MP3.
      -   `Jpg`—Preview format is JPG.
      -   `Pdf`—Preview format is PDF.
      -   `Svg`—Preview format is compressed SVG.
      -   `Thumbnail`—Preview format is 240 x 180 PNG.
      -   `ThumbnailBig`—Preview format is 720 x 480 PNG.
      -   `ThumbnailTiny`—Preview format is 120 x 90 PNG.
      -   `Video`—Preview format is MP4.

      PDF previews are available for files of type DOC, DOCX, PPT, PPTX, TEXT, XLS, and XLSX. SVG files are generated on demand.

      If you’re concerned that feature-rich SVG previews don’t work in your org, choose alternative file previews. To use JPG file previews, enter `general` in the Quick Find box in Setup. Select General Settings, and then select **Display alternative file previews**.

#### Return Value

Type: [`ConnectApi.FilePreview`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-file-preview.md#connectapifilepreview)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFilePreview(communityId, repositoryId, repositoryFileId, formatType, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetfilepreviewcommunityid-repositoryid-repositoryfileid-formattype-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFilePreview(communityId, repositoryId, repositoryFileId, formatType, startPageNumber, endPageNumber)`

Get a page or page range of a repository file preview in an Experience Cloud site.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.FilePreview getFilePreview(String communityId, String repositoryId, String repositoryFileId, ConnectApi.FilePreviewFormat formatType, Integer startPageNumber, Integer endPageNumber)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFileId_

    - : Type: String

      The ID of the repository file.

- _formatType_

    - : Type: [`ConnectApi.FilePreviewFormat`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifilepreviewformat)

      Specifies the format of the file preview. Values are:

      -   `Audio`—Preview format is MP3.
      -   `Jpg`—Preview format is JPG.
      -   `Pdf`—Preview format is PDF.
      -   `Svg`—Preview format is compressed SVG.
      -   `Thumbnail`—Preview format is 240 x 180 PNG.
      -   `ThumbnailBig`—Preview format is 720 x 480 PNG.
      -   `ThumbnailTiny`—Preview format is 120 x 90 PNG.
      -   `Video`—Preview format is MP4.

      PDF previews are available for files of type DOC, DOCX, PPT, PPTX, TEXT, XLS, and XLSX. SVG files are generated on demand.

      If you’re concerned that feature-rich SVG previews don’t work in your org, choose alternative file previews. To use JPG file previews, enter `general` in the Quick Find box in Setup. Select General Settings, and then select **Display alternative file previews**.

- _startPageNumber_

    - : Type: Integer

      The starting page number in the range of file preview URLs.

- _endPageNumber_

    - : Type: Integer

      The ending page number in the range of file preview URLs.

#### Return Value

Type: [`ConnectApi.FilePreview`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-file-preview.md#connectapifilepreview)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFilePreview(communityId, repositoryId, repositoryFileId, formatType, startPageNumber, endPageNumber, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetfilepreviewcommunityid-repositoryid-repositoryfileid-formattype-startpagenumber-endpagenumber-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getItemType(repositoryId, repositoryItemTypeId)`

Get information about an item type associated with a repository.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ContentHubItemTypeDetail getItemType(String repositoryId, String repositoryItemTypeId)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryItemTypeId_

    - : Type: String

      The ID of the repository item type.

#### Return Value

Type: [`ConnectApi.ContentHubItemTypeDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-content-hub-item-type-detail.md#connectapicontenthubitemtypedetail)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetItemType(repositoryId, repositoryItemTypeId, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetitemtyperepositoryid-repositoryitemtypeid-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getItemType(communityId, repositoryId, repositoryItemTypeId)`

Get information about an item type associated with a repository in an Experience Cloud site.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ContentHubItemTypeDetail getItemType(String communityId, String repositoryId, String repositoryItemTypeId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryItemTypeId_

    - : Type: String

      The ID of the repository item type.

#### Return Value

Type: [`ConnectApi.ContentHubItemTypeDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-content-hub-item-type-detail.md#connectapicontenthubitemtypedetail)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetItemType(communityId, repositoryId, repositoryItemTypeId, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetitemtypecommunityid-repositoryid-repositoryitemtypeid-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getPreviews(repositoryId, repositoryFileId)`

Get information about a repository file’s supported previews.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.FilePreviewCollection getPreviews(String repositoryId, String repositoryFileId)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFileId_

    - : Type: String

      The ID of the repository file.

#### Return Value

Type: [`ConnectApi.FilePreviewCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-file-preview-collection.md#connectapifilepreviewcollection)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

#### Example

This example gets all supported preview formats and their respective URLs and number of renditions. For each supported preview format, we show every rendition URL available.


```apex
final String gDriveRepositoryId = '0XCxx00000000ODGAY', gDriveFileId = 'document:1-zcA1BaeoQbo2_yNFiHCcK6QJTPmOke-kHFC4TYg3rk';
final ConnectApi.FilePreviewCollection previewsCollection = ConnectApi.ContentHub.getPreviews(gDriveRepositoryId, gDriveFileId);
for(ConnectApi.FilePreview filePreview : previewsCollection.previews){
   System.debug(String.format('Preview - URL: \'\'{0}\'\', format: \'\'{1}\'\', nbr of renditions for this format: {2}', new String[]{ filePreview.url, filePreview.format.name(),String.valueOf(filePreview.previewUrls.size())}));
   for(ConnectApi.FilePreviewUrl filePreviewUrl : filePreview.previewUrls){
      System.debug('-----> Rendition URL: ' + filePreviewUrl.previewUrl);
      }
}
```

**See Also**  


-   [setTestGetPreviews(repositoryId, repositoryFileId, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetpreviewsrepositoryid-repositoryfileid-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getPreviews(communityId, repositoryId, repositoryFileId)`

Get information about a repository file’s supported previews in an Experience Cloud site.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.FilePreviewCollection getPreviews(String communityId, String repositoryId, String repositoryFileId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFileId_

    - : Type: String

      The ID of the repository file.

#### Return Value

Type: [`ConnectApi.FilePreviewCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-file-preview-collection.md#connectapifilepreviewcollection)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetPreviews(communityId, repositoryId, repositoryFileId, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetpreviewscommunityid-repositoryid-repositoryfileid-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getRepositories()`

Get a list of repositories.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ContentHubRepositoryCollection getRepositories()`



#### Return Value

Type: [`ConnectApi.ContentHubRepositoryCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-content-hub-repository-collection.md#connectapicontenthubrepositorycollection)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

#### Example

This example gets all repositories and gets the first SharePoint online repository found.


```apex
final string sharePointOnlineProviderType ='ContentHubSharepointOffice365';
final ConnectApi.ContentHubRepositoryCollection repositoryCollection = ConnectApi.ContentHub.getRepositories();
ConnectApi.ContentHubRepository sharePointOnlineRepository = null;
for(ConnectApi.ContentHubRepository repository : repositoryCollection.repositories){
   if(sharePointOnlineProviderType.equalsIgnoreCase(repository.providerType.type)){
      sharePointOnlineRepository = repository;
      break;
   }
}

```

**See Also**  


-   [setTestGetRepositories(result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetrepositoriesresult)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getRepositories(communityId)`

Get a list of repositories in an Experience Cloud site.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ContentHubRepositoryCollection getRepositories(String communityId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

#### Return Value

Type: [`ConnectApi.ContentHubRepositoryCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-content-hub-repository-collection.md#connectapicontenthubrepositorycollection)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetRepositories(communityId, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetrepositoriescommunityid-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getRepositories(pageParam, pageSize)`

Get a page of repositories.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ContentHubRepositoryCollection getRepositories(Integer pageParam, Integer pageSize)`



#### Parameters

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default page size is 25.

#### Return Value

Type: [`ConnectApi.ContentHubRepositoryCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-content-hub-repository-collection.md#connectapicontenthubrepositorycollection)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetRepositories(pageParam, pageSize, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetrepositoriespageparam-pagesize-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getRepositories(communityId, pageParam, pageSize)`

Get a page of repositories in an Experience Cloud site.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ContentHubRepositoryCollection getRepositories(String communityId, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default page size is 25.

#### Return Value

Type: [`ConnectApi.ContentHubRepositoryCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-content-hub-repository-collection.md#connectapicontenthubrepositorycollection)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetRepositories(communityId, pageParam, pageSize, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetrepositoriescommunityid-pageparam-pagesize-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getRepository(repositoryId)`

Get a repository.

#### API Version

369.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ContentHubRepository getRepository(String repositoryId)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

#### Return Value

Type: [`ConnectApi.ContentHubRepository`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-content-hub-repository.md#connectapicontenthubrepository)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

#### Example


```apex
final string repositoryId = '0XCxx0000000123GAA';
final ConnectApi.ContentHubRepository repository = ConnectApi.ContentHub.getRepository(repositoryId);
```

**See Also**  


-   [setTestGetRepository(repositoryId, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetrepositoryrepositoryid-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getRepository(communityId, repositoryId)`

Get a repository in an Experience Cloud site.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ContentHubRepository getRepository(String communityId, String repositoryId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

#### Return Value

Type: [`ConnectApi.ContentHubRepository`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-content-hub-repository.md#connectapicontenthubrepository)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetRepository(communityId, repositoryId, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetrepositorycommunityid-repositoryid-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getRepositoryFile(repositoryId, repositoryFileId)`

Get a repository file.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RepositoryFileDetail getRepositoryFile(String repositoryId, String repositoryFileId)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFileId_

    - : Type: String

      The ID of the repository file.

#### Return Value

Type: [`ConnectApi.RepositoryFileDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-file-detail.md#connectapirepositoryfiledetail)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

#### Example


```apex
final String gDriveRepositoryId = '0XCxx00000000ODGAY', gDriveFileId = 'file:0B0lTys1KmM3sTmxKNjVJbWZja00';
final ConnectApi.RepositoryFileDetail file = ConnectApi.ContentHub.getRepositoryFile(gDriveRepositoryId, gDriveFileId);
System.debug(String.format('File - name: \'\'{0}\'\', size: {1}, external URL: \'\'{2}\'\', download URL: \'\'{3}\'\'', 
   new String[]{ file.name, String.valueOf(file.contentSize), file.externalDocumentUrl, file.downloadUrl}));
```

**See Also**  


-   [setTestGetRepositoryFile(repositoryId, repositoryFileId, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetrepositoryfilerepositoryid-repositoryfileid-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getRepositoryFile(repositoryId, repositoryFileId, includeExternalFilePermissionsInfo)`

Get a repository file with or without permissions information.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RepositoryFileDetail getRepositoryFile(String repositoryId, String repositoryFileId, Boolean includeExternalFilePermissionsInfo)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFileId_

    - : Type: String

      The ID of the repository file.

- _includeExternalFilePermissionsInfo_

    - : Type: Boolean

      Specifies whether to include permission information, such as whether the file is shared and what are the available permission types.

      Managing external file permissions is supported for Google Drive, SharePoint Online, and OneDrive for Business.

#### Return Value

Type: [`ConnectApi.RepositoryFileDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-file-detail.md#connectapirepositoryfiledetail)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

#### Example


```apex
final String gDriveRepositoryId = '0XCxx00000000ODGAY', gDriveFileId = 'file:0B0lTys1KmM3sTmxKNjVJbWZja00';

final ConnectApi.RepositoryFileDetail file = ConnectApi.ContentHub.getRepositoryFile(gDriveRepositoryId, gDriveFileId, true);
System.debug(String.format('File - name: \'\'{0}\'\', size: {1}, external URL: \'\'{2}\'\', download URL: \'\'{3}\'\'', new String[]{ file.name, String.valueOf(file.contentSize), file.externalDocumentUrl, file.downloadUrl}));
final ConnectApi.ExternalFilePermissionInformation externalFilePermInfo = file.externalFilePermissionInformation;

//permission types
final List<ConnectApi.ContentHubPermissionType> permissionTypes = externalFilePermInfo.externalFilePermissionTypes;
for(ConnectApi.ContentHubPermissionType permissionType : permissionTypes){
   System.debug(String.format('Permission type - id: \'\'{0}\'\', label: \'\'{1}\'\'', new String[]{ permissionType.id, permissionType.label}));
}

//permission groups
final List<ConnectApi.RepositoryGroupSummary> groups = externalFilePermInfo.repositoryPublicGroups;
for(ConnectApi.RepositoryGroupSummary ggroup : groups){
   System.debug(String.format('Group - id: \'\'{0}\'\', name: \'\'{1}\'\', type: \'\'{2}\'\'', new String[]{ ggroup.id, ggroup.name, ggroup.type.name()}));
}
```

**See Also**  


-   [setTestGetRepositoryFile(repositoryId, repositoryFileId, includeExternalFilePermissionsInfo, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetrepositoryfilerepositoryid-repositoryfileid-includeexternalfilepermissionsinfo-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getRepositoryFile(communityId, repositoryId, repositoryFileId)`

Get a repository file in an Experience Cloud site.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RepositoryFileDetail getRepositoryFile(String communityId, String repositoryId, String repositoryFileId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFileId_

    - : Type: String

      The ID of the repository file.

#### Return Value

Type: [`ConnectApi.RepositoryFileDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-file-detail.md#connectapirepositoryfiledetail)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetRepositoryFile(communityId, repositoryId, repositoryFileId, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetrepositoryfilecommunityid-repositoryid-repositoryfileid-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getRepositoryFile(communityId, repositoryId, repositoryFileId, includeExternalFilePermissionsInfo)`

Get a repository file with or without permissions information in an Experience Cloud site.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RepositoryFileDetail getRepositoryFile(String communityId, String repositoryId, String repositoryFileId, Boolean includeExternalFilePermissionsInfo)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFileId_

    - : Type: String

      The ID of the repository file.

- _includeExternalFilePermissionsInfo_

    - : Type: Boolean

      Specifies whether to include permission information, such as whether the file is shared and what are the available permission types.

      Managing external file permissions is supported for Google Drive, SharePoint Online, and OneDrive for Business.

#### Return Value

Type: [`ConnectApi.RepositoryFileDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-file-detail.md#connectapirepositoryfiledetail)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetRepositoryFile(communityId, repositoryId, repositoryFileId, includeExternalFilePermissionsInfo, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetrepositoryfilecommunityid-repositoryid-repositoryfileid-includeexternalfilepermissionsinfo-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getRepositoryFolder(repositoryId, repositoryFolderId)`

Get a repository folder.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RepositoryFolderDetail getRepositoryFolder(String repositoryId, String repositoryFolderId)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFolderId_

    - : Type: String

      The ID of the repository folder.

#### Return Value

Type: [`ConnectApi.RepositoryFolderDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-folder-detail.md#connectapirepositoryfolderdetail)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

#### Example


```apex
final String gDriveRepositoryId = '0XCxx00000000ODGAY', gDriveFolderId = 'folder:0B0lTys1KmM3sSVJ2bjIzTGFqSWs';
final ConnectApi.RepositoryFolderDetail folder = ConnectApi.ContentHub.getRepositoryFolder(gDriveRepositoryId, gDriveFolderId);
System.debug(String.format('Folder - name: \'\'{0}\'\', description: \'\'{1}\'\', external URL: \'\'{2}\'\', folder items URL: \'\'{3}\'\'', 
   new String[]{ folder.name, folder.description, folder.externalFolderUrl, folder.folderItemsUrl}));
```

**See Also**  


-   [setTestGetRepositoryFolder(repositoryId, repositoryFolderId, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetrepositoryfolderrepositoryid-repositoryfolderid-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getRepositoryFolder(communityId, repositoryId, repositoryFolderId)`

Get a repository folder in an Experience Cloud site.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RepositoryFolderDetail getRepositoryFolder(String communityId, String repositoryId, String repositoryFolderId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFolderId_

    - : Type: String

      The ID of the repository folder.

#### Return Value

Type: [`ConnectApi.RepositoryFolderDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-folder-detail.md#connectapirepositoryfolderdetail)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetRepositoryFolder(communityId, repositoryId, repositoryFolderId, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetrepositoryfoldercommunityid-repositoryid-repositoryfolderid-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getRepositoryFolderItems(repositoryId, repositoryFolderId)`

Get repository folder items.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RepositoryFolderItemsCollection getRepositoryFolderItems(String repositoryId, String repositoryFolderId)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFolderId_

    - : Type: String

      The ID of the repository folder.

#### Return Value

Type: [`ConnectApi.RepositoryFolderItemsCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-folder-items-collection.md#connectapirepositoryfolderitemscollection)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

#### Example

This example gets the collection of items in a repository folder. For files, we show the file’s name, size, external URL, and download URL. For folders, we show the folder’s name, description, and external URL.


```apex
final String gDriveRepositoryId = '0XCxx00000000ODGAY', gDriveFolderId = 'folder:0B0lTys1KmM3sSVJ2bjIzTGFqSWs';
final ConnectApi.RepositoryFolderItemsCollection folderItemsColl = ConnectApi.ContentHub.getRepositoryFolderItems(gDriveRepositoryId,gDriveFolderId);
final List<ConnectApi.RepositoryFolderItem> folderItems = folderItemsColl.items;
System.debug('Number of items in repository folder: ' + folderItems.size());
for(ConnectApi.RepositoryFolderItem item : folderItems){
   ConnectApi.RepositoryFileSummary fileSummary = item.file;
   if(fileSummary != null){
      System.debug(String.format('File item - name: \'\'{0}\'\', size: {1}, external URL: \'\'{2}\'\', download URL: \'\'{3}\'\'', new String[]{ fileSummary.name, String.valueOf(fileSummary.contentSize), fileSummary.externalDocumentUrl, fileSummary.downloadUrl}));
      }else{
         ConnectApi.RepositoryFolderSummary folderSummary = item.folder;
         System.debug(String.format('Folder item - name: \'\'{0}\'\', description: \'\'{1}\'\'',  new String[]{ folderSummary.name, folderSummary.description}));
      }
}
```

**See Also**  


-   [setTestGetRepositoryFolderItems(repositoryId, repositoryFolderId, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetrepositoryfolderitemsrepositoryid-repositoryfolderid-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getRepositoryFolderItems(communityId, repositoryId, repositoryFolderId)`

Get repository folder items in an Experience Cloud site.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RepositoryFolderItemsCollection getRepositoryFolderItems(String communityId, String repositoryId, String repositoryFolderId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFolderId_

    - : Type: String

      The ID of the repository folder.

#### Return Value

Type: [`ConnectApi.RepositoryFolderItemsCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-folder-items-collection.md#connectapirepositoryfolderitemscollection)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetRepositoryFolderItems(communityId, repositoryId, repositoryFolderId, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetrepositoryfolderitemscommunityid-repositoryid-repositoryfolderid-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getRepositoryFolderItems(repositoryId, repositoryFolderId, pageParam, pageSize)`

Get a page of repository folder items.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RepositoryFolderItemsCollection getRepositoryFolderItems(String repositoryId, String repositoryFolderId, Integer pageParam, Integer pageSize)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFolderId_

    - : Type: String

      The ID of the repository folder.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default page size is 25.

#### Return Value

Type: [`ConnectApi.RepositoryFolderItemsCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-folder-items-collection.md#connectapirepositoryfolderitemscollection)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetRepositoryFolderItems(repositoryId, repositoryFolderId, pageParam, pageSize, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetrepositoryfolderitemsrepositoryid-repositoryfolderid-pageparam-pagesize-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getRepositoryFolderItems(communityId, repositoryId, repositoryFolderId, pageParam, pageSize)`

Get a page of repository folder items in an Experience Cloud site.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RepositoryFolderItemsCollection getRepositoryFolderItems(String communityId, String repositoryId, String repositoryFolderId, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFolderId_

    - : Type: String

      The ID of the repository folder.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default page size is 25.

#### Return Value

Type: [`ConnectApi.RepositoryFolderItemsCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-folder-items-collection.md#connectapirepositoryfolderitemscollection)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetRepositoryFolderItems(communityId, repositoryId, repositoryFolderId, pageParam, pageSize, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestgetrepositoryfolderitemscommunityid-repositoryid-repositoryfolderid-pageparam-pagesize-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `updateRepositoryFile(repositoryId, repositoryFileId, file)`

Update the name of a repository file.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RepositoryFileDetail updateRepositoryFile(String repositoryId, String repositoryFileId, ConnectApi.ContentHubItemInput file)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFileId_

    - : Type: String

      The ID of the repository file.

- _file_

    - : Type: [`ConnectApi.ContentHubItemInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-content-hub-item.md#connectapicontenthubiteminput)

      The item type ID and fields of the item type.

      When updating the metadata of a repository file, only the name field can be updated.

#### Return Value

Type: [`ConnectApi.RepositoryFileDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-file-detail.md#connectapirepositoryfiledetail)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

#### Example

This example updates the name of a file in a Google Drive repository. After the file is updated, we show the file’s ID, name, description, external URL, download URL.


```apex
final String gDriveRepositoryId = '0XCxx00000000ODGAY', gDriveFolderId = 'folder:0B0lTys1KmM3sSVJ2bjIzTGFqSWs', gDriveFileId = 'document:1q9OatVpcyYBK-JWzp_PhR75ulQghwFP15zhkamKrRcQ';

final ConnectApi.ContentHubItemInput updatedItem = new ConnectApi.ContentHubItemInput();
updatedItem.itemTypeId = 'document'; //see getAllowedTypes for any file item types available for creation/update
updatedItem.fields = new List<ConnectApi.ContentHubFieldValueInput>();

//Metadata: name field
final ConnectApi.ContentHubFieldValueInput fieldValueInputName = new ConnectApi.ContentHubFieldValueInput();
fieldValueInputName.name = 'name';
fieldValueInputName.value =  'updated file name.txt';
updatedItem.fields.add(fieldValueInputName);

final ConnectApi.RepositoryFileDetail updatedFile = ConnectApi.ContentHub.updateRepositoryFile(gDriveRepositoryId, gDriveFileId, updatedItem);
System.debug(String.format('Updated file - id: \'\'{0}\'\', name: \'\'{1}\'\', description: \'\'{2}\'\',\n external URL: \'\'{3}\'\', download URL: \'\'{4}\'\'',  new String[]{ updatedFile.id, updatedFile.name, updatedFile.description, updatedFile.externalDocumentUrl, updatedFile.downloadUrl}));
```

**See Also**  


-   [setTestUpdateRepositoryFile(communityId, repositoryId, repositoryFileId, file, fileData, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestupdaterepositoryfilecommunityid-repositoryid-repositoryfileid-file-filedata-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `updateRepositoryFile(repositoryId, repositoryFileId, file, fileData)`

Update the content of a repository file.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RepositoryFileDetail updateRepositoryFile(String repositoryId, String repositoryFileId, ConnectApi.ContentHubItemInput file, ConnectApi.BinaryInput fileData)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFileId_

    - : Type: String

      The ID of the repository file.

- _file_

    - : Type: [`ConnectApi.ContentHubItemInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-content-hub-item.md#connectapicontenthubiteminput)

      The item type ID and fields of the item type.

      When updating the metadata of a repository file, only the name field can be updated.

- _fileData_

    - : Type: [`ConnectApi.BinaryInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md#connectapibinaryinput)

      The binary file.

#### Return Value

Type: [`ConnectApi.RepositoryFileDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-file-detail.md#connectapirepositoryfiledetail)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

#### Example

This example updates the content and name of a file in a Google Drive repository. After the file is updated, we show the file’s ID, name, description, external URL, and download URL.


```apex
final String gDriveRepositoryId = '0XCxx00000000ODGAY', gDriveFolderId = 'folder:0B0lTys1KmM3sSVJ2bjIzTGFqSWs', gDriveFileId = 'document:1q9OatVpcyYBK-JWzp_PhR75ulQghwFP15zhkamKrRcQ';

final ConnectApi.ContentHubItemInput updatedItem = new ConnectApi.ContentHubItemInput();
updatedItem.itemTypeId = 'document'; //see getAllowedTypes for any file item types available for creation/update
updatedItem.fields = new List<ConnectApi.ContentHubFieldValueInput>();

//Metadata: name field
final ConnectApi.ContentHubFieldValueInput fieldValueInputName = new ConnectApi.ContentHubFieldValueInput();
fieldValueInputName.name = 'name';
fieldValueInputName.value =  'updated file name.txt';
updatedItem.fields.add(fieldValueInputName);

//Binary content
final Blob updatedFileBlob = Blob.valueOf('even more awesome content for updated file');
final String updatedFileMimeType = 'text/plain';
final ConnectApi.BinaryInput fileBinaryInput = new ConnectApi.BinaryInput(updatedFileBlob, updatedFileMimeType, updatedFileName);

final ConnectApi.RepositoryFileDetail updatedFile = ConnectApi.ContentHub.updateRepositoryFile(gDriveRepositoryId, gDriveFileId, updatedItem);
System.debug(String.format('Updated file - id: \'\'{0}\'\', name: \'\'{1}\'\', description: \'\'{2}\'\',\n external URL: \'\'{3}\'\', download URL: \'\'{4}\'\'',  new String[]{ updatedFile.id, updatedFile.name, updatedFile.description, updatedFile.externalDocumentUrl, updatedFile.downloadUrl}));
```

**See Also**  


-   [setTestUpdateRepositoryFile(repositoryId, repositoryFileId, file, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestupdaterepositoryfilerepositoryid-repositoryfileid-file-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `updateRepositoryFile(communityId, repositoryId, repositoryFileId, file)`

Update the name of a repository file in an Experience Cloud site.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RepositoryFileDetail updateRepositoryFile(String communityId, String repositoryId, String repositoryFileId, ConnectApi.ContentHubItemInput file)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFileId_

    - : Type: String

      The ID of the repository file.

- _file_

    - : Type: [`ConnectApi.ContentHubItemInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-content-hub-item.md#connectapicontenthubiteminput)

      The item type ID and fields of the item type.

      When updating the metadata of a repository file, only the name field can be updated.

#### Return Value

Type: [`ConnectApi.RepositoryFileDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-file-detail.md#connectapirepositoryfiledetail)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestUpdateRepositoryFile(repositoryId, repositoryFileId, file, fileData, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestupdaterepositoryfilerepositoryid-repositoryfileid-file-filedata-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `updateRepositoryFile(communityId, repositoryId, repositoryFileId, file, fileData)`

Update the content of a repository file in an Experience Cloud site.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RepositoryFileDetail updateRepositoryFile(String communityId, String repositoryId, String repositoryFileId, ConnectApi.ContentHubItemInput file, ConnectApi.BinaryInput fileData)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFileId_

    - : Type: String

      The ID of the repository file.

- _file_

    - : Type: [`ConnectApi.ContentHubItemInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-content-hub-item.md#connectapicontenthubiteminput)

      The item type ID and fields of the item type.

      When updating the metadata of a repository file, only the name field can be updated.

- _fileData_

    - : Type: [`ConnectApi.BinaryInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md#connectapibinaryinput)

      The binary file.

#### Return Value

Type: [`ConnectApi.RepositoryFileDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-file-detail.md#connectapirepositoryfiledetail)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestUpdateRepositoryFile(communityId, repositoryId, repositoryFileId, file, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#settestupdaterepositoryfilecommunityid-repositoryid-repositoryfileid-file-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

## ContentHub Test Methods

These test methods are for `ContentHub`. All methods are static.

For information about using these methods to test your `ConnectApi` code, see [Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html).

### `setTestAddRepositoryItem(repositoryId, repositoryFolderId, file, result)`

Register a `ConnectApi.RepositoryFolderItem` object to be returned when the matching `addRepositoryItem(repositoryId, repositoryFolderId, file)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestAddRepositoryItem(String repositoryId, String repositoryFolderId, ConnectApi.ContentHubItemInput file, ConnectApi.RepositoryFolderItem result)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFolderId_

    - : Type: String

      The ID of the repository folder.

- _file_

    - : Type: [`ConnectApi.ContentHubItemInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-content-hub-item.md#connectapicontenthubiteminput)

      The item type ID and fields of the item type.

- _result_

    - : Type: [`ConnectApi.RepositoryFolderItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-folder-item.md#connectapirepositoryfolderitem)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [addRepositoryItem(repositoryId, repositoryFolderId, file)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#addrepositoryitemrepositoryid-repositoryfolderid-file)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestAddRepositoryItem(communityId, repositoryId, repositoryFolderId, file, result)`

Register a `ConnectApi.RepositoryFolderItem` object to be returned when the matching `addRepositoryItem(communityId, repositoryId, repositoryFolderId, file)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestAddRepositoryItem(String communityId, String repositoryId, String repositoryFolderId, ConnectApi.ContentHubItemInput file, ConnectApi.RepositoryFolderItem result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFolderId_

    - : Type: String

      The ID of the repository folder.

- _file_

    - : Type: [`ConnectApi.ContentHubItemInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-content-hub-item.md#connectapicontenthubiteminput)

      The item type ID and fields of the item type.

- _result_

    - : Type: [`ConnectApi.RepositoryFolderItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-folder-item.md#connectapirepositoryfolderitem)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [addRepositoryItem(communityId, repositoryId, repositoryFolderId, file)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#addrepositoryitemcommunityid-repositoryid-repositoryfolderid-file)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestAddRepositoryItem(repositoryId, repositoryFolderId, file, fileData, result)`

Register a `ConnectApi.RepositoryFolderItem` object to be returned when the matching `addRepositoryItem(repositoryId, repositoryFolderId, file, fileData)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestAddRepositoryItem(String repositoryId, String repositoryFolderId, ConnectApi.ContentHubItemInput file, ConnectApi.BinaryInput fileData, ConnectApi.RepositoryFolderItem result)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFolderId_

    - : Type: String

      The ID of the repository folder.

- _file_

    - : Type: [`ConnectApi.ContentHubItemInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-content-hub-item.md#connectapicontenthubiteminput)

      The item type ID and fields of the item type.

- _fileData_

    - : Type: [`ConnectApi.BinaryInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md#connectapibinaryinput)

      The binary file.

- _result_

    - : Type: [`ConnectApi.RepositoryFolderItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-folder-item.md#connectapirepositoryfolderitem)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [addRepositoryItem(repositoryId, repositoryFolderId, file, fileData)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#addrepositoryitemrepositoryid-repositoryfolderid-file-filedata)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestAddRepositoryItem(communityId, repositoryId, repositoryFolderId, file, fileData, result)`

Register a `ConnectApi.RepositoryFolderItem` object to be returned when the matching `addRepositoryItem(communityId, repositoryId, repositoryFolderId, file, fileData)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestAddRepositoryItem(String communityId, String repositoryId, String repositoryFolderId, ConnectApi.ContentHubItemInput file, ConnectApi.BinaryInput fileData, ConnectApi.RepositoryFolderItem result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFolderId_

    - : Type: String

      The ID of the repository folder.

- _file_

    - : Type: [`ConnectApi.ContentHubItemInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-content-hub-item.md#connectapicontenthubiteminput)

      The item type ID and fields of the item type.

- _fileData_

    - : Type: [`ConnectApi.BinaryInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md#connectapibinaryinput)

      The binary file.

- _result_

    - : Type: [`ConnectApi.RepositoryFolderItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-folder-item.md#connectapirepositoryfolderitem)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [addRepositoryItem(communityId, repositoryId, repositoryFolderId, file, fileData)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#addrepositoryitemcommunityid-repositoryid-repositoryfolderid-file-filedata)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetAllowedItemTypes(repositoryId, repositoryFolderId, result)`

Register a `ConnectApi.ContentHubAllowedItemTypeCollection` object to be returned when the matching `getAllowedItemTypes(repositoryId, repositoryFolderId)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetAllowedItemTypes(String repositoryId, String repositoryFolderId, ConnectApi.ContentHubAllowedItemTypeCollection result)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFolderId_

    - : Type: String

      The ID of the repository folder.

- _result_

    - : Type: [`ConnectApi.ContentHubAllowedItemTypeCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-content-hub-allowed-item-type-collection.md#connectapicontenthuballoweditemtypecollection)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getAllowedItemTypes(repositoryId, repositoryFolderId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getalloweditemtypesrepositoryid-repositoryfolderid)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetAllowedItemTypes(repositoryId, repositoryFolderId, filter, result)`

Register a `ConnectApi.ContentHubAllowedItemTypeCollection` object to be returned when the matching `getAllowedItemTypes(repositoryId, repositoryFolderId, filter)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetAllowedItemTypes(String repositoryId, String repositoryFolderId, ConnectApi.ContentHubItemType filter, ConnectApi.ContentHubAllowedItemTypeCollection result)`



#### Parameters

**_repositoryId_**

Type: String

The ID of the repository.

**_repositoryFolderId_**

Type: String

The ID of the repository folder.

**_filter_**

Type: [`ConnectApi.ContentHubItemType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicontenthubitemtype)

Item types. Values are:

-   `Any`—Includes files and folders.
-   `FilesOnly`—Includes files only.
-   `FoldersOnly`—Includes folders only.

**_result_**

Type: [`ConnectApi.ContentHubAllowedItemTypeCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-content-hub-allowed-item-type-collection.md#connectapicontenthuballoweditemtypecollection)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getAllowedItemTypes(repositoryId, repositoryFolderId, filter)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getalloweditemtypesrepositoryid-repositoryfolderid-filter)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetAllowedItemTypes(communityId, repositoryId, repositoryFolderId, result)`

Register a `ConnectApi.ContentHubAllowedItemTypeCollection` object to be returned when the matching `getAllowedItemTypes(communityId, repositoryId, repositoryFolderId)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetAllowedItemTypes(String communityId, String repositoryId, String repositoryFolderId, ConnectApi.ContentHubAllowedItemTypeCollection result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFolderId_

    - : Type: String

      The ID of the repository folder.

- _result_

    - : Type: [`ConnectApi.ContentHubAllowedItemTypeCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-content-hub-allowed-item-type-collection.md#connectapicontenthuballoweditemtypecollection)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getAllowedItemTypes(communityId, repositoryId, repositoryFolderId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getalloweditemtypescommunityid-repositoryid-repositoryfolderid)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetAllowedItemTypes(communityId, repositoryId, repositoryFolderId, filter, result)`

Register a `ConnectApi.ContentHubAllowedItemTypeCollection` object to be returned when the matching `getAllowedItemTypes(communityId, repositoryId, repositoryFolderId, filter)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetAllowedItemTypes(String communityId, String repositoryId, String repositoryFolderId, ConnectApi.ContentHubItemType filter, ConnectApi.ContentHubAllowedItemTypeCollection result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_repositoryId_**

Type: String

The ID of the repository.

**_repositoryFolderId_**

Type: String

The ID of the repository folder.

**_filter_**

Type: [`ConnectApi.ContentHubItemType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicontenthubitemtype)

Item types. Values are:

-   `Any`—Includes files and folders.
-   `FilesOnly`—Includes files only.
-   `FoldersOnly`—Includes folders only.

**_result_**

Type: [`ConnectApi.ContentHubAllowedItemTypeCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-content-hub-allowed-item-type-collection.md#connectapicontenthuballoweditemtypecollection)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getAllowedItemTypes(communityId, repositoryId, repositoryFolderId, filter)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getalloweditemtypescommunityid-repositoryid-repositoryfolderid-filter)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFilePreview(repositoryId, repositoryFileId, formatType, result)`

Register a `ConnectApi.FilePreview` object to be returned when the matching `getFilePreview(repositoryId, repositoryFileId, formatType)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetFilePreview(String repositoryId, String repositoryFileId, ConnectApi.FilePreviewFormat formatType, ConnectApi.FilePreview result)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFileId_

    - : Type: String

      The ID of the repository file.

- _formatType_

    - : Type: [`ConnectApi.FilePreviewFormat`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifilepreviewformat)

      Specifies the format of the file preview. Values are:

      -   `Audio`—Preview format is MP3.
      -   `Jpg`—Preview format is JPG.
      -   `Pdf`—Preview format is PDF.
      -   `Svg`—Preview format is compressed SVG.
      -   `Thumbnail`—Preview format is 240 x 180 PNG.
      -   `ThumbnailBig`—Preview format is 720 x 480 PNG.
      -   `ThumbnailTiny`—Preview format is 120 x 90 PNG.
      -   `Video`—Preview format is MP4.

      PDF previews are available for files of type DOC, DOCX, PPT, PPTX, TEXT, XLS, and XLSX. SVG files are generated on demand.

      If you’re concerned that feature-rich SVG previews don’t work in your org, choose alternative file previews. To use JPG file previews, enter `general` in the Quick Find box in Setup. Select General Settings, and then select **Display alternative file previews**.

- _result_

    - : Type: [`ConnectApi.FilePreview`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-file-preview.md#connectapifilepreview)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFilePreview(repositoryId, repositoryFileId, formatType)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getfilepreviewrepositoryid-repositoryfileid-formattype)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFilePreview(repositoryId, repositoryFileId, formatType, startPageNumber, endPageNumber, result)`

Register a `ConnectApi.FilePreview` object to be returned when the matching `getFilePreview(repositoryId, repositoryFileId, formatType, startPageNumber, endPageNumber)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetFilePreview(String repositoryId, String repositoryFileId, ConnectApi.FilePreviewFormat formatType, Integer startPageNumber, Integer endPageNumber, ConnectApi.FilePreview result)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFileId_

    - : Type: String

      The ID of the repository file.

- _formatType_

    - : Type: [`ConnectApi.FilePreviewFormat`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifilepreviewformat)

      Specifies the format of the file preview. Values are:

      -   `Audio`—Preview format is MP3.
      -   `Jpg`—Preview format is JPG.
      -   `Pdf`—Preview format is PDF.
      -   `Svg`—Preview format is compressed SVG.
      -   `Thumbnail`—Preview format is 240 x 180 PNG.
      -   `ThumbnailBig`—Preview format is 720 x 480 PNG.
      -   `ThumbnailTiny`—Preview format is 120 x 90 PNG.
      -   `Video`—Preview format is MP4.

      PDF previews are available for files of type DOC, DOCX, PPT, PPTX, TEXT, XLS, and XLSX. SVG files are generated on demand.

      If you’re concerned that feature-rich SVG previews don’t work in your org, choose alternative file previews. To use JPG file previews, enter `general` in the Quick Find box in Setup. Select General Settings, and then select **Display alternative file previews**.

- _startPageNumber_

    - : Type: Integer

      The starting page number in the range of file preview URLs.

- _endPageNumber_

    - : Type: Integer

      The ending page number in the range of file preview URLs.

- _result_

    - : Type: [`ConnectApi.FilePreview`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-file-preview.md#connectapifilepreview)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFilePreview(repositoryId, repositoryFileId, formatType, startPageNumber, endPageNumber)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getfilepreviewrepositoryid-repositoryfileid-formattype-startpagenumber-endpagenumber)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFilePreview(communityId, repositoryId, repositoryFileId, formatType, result)`

Register a `ConnectApi.FilePreview` object to be returned when the matching `getFilePreview(communityId, repositoryId, repositoryFileId, formatType)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetFilePreview(String communityId, String repositoryId, String repositoryFileId, ConnectApi.FilePreviewFormat formatType, ConnectApi.FilePreview result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFileId_

    - : Type: String

      The ID of the repository file.

- _formatType_

    - : Type: [`ConnectApi.FilePreviewFormat`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifilepreviewformat)

      Specifies the format of the file preview. Values are:

      -   `Audio`—Preview format is MP3.
      -   `Jpg`—Preview format is JPG.
      -   `Pdf`—Preview format is PDF.
      -   `Svg`—Preview format is compressed SVG.
      -   `Thumbnail`—Preview format is 240 x 180 PNG.
      -   `ThumbnailBig`—Preview format is 720 x 480 PNG.
      -   `ThumbnailTiny`—Preview format is 120 x 90 PNG.
      -   `Video`—Preview format is MP4.

      PDF previews are available for files of type DOC, DOCX, PPT, PPTX, TEXT, XLS, and XLSX. SVG files are generated on demand.

      If you’re concerned that feature-rich SVG previews don’t work in your org, choose alternative file previews. To use JPG file previews, enter `general` in the Quick Find box in Setup. Select General Settings, and then select **Display alternative file previews**.

- _result_

    - : Type: [`ConnectApi.FilePreview`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-file-preview.md#connectapifilepreview)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFilePreview(communityId, repositoryId, repositoryFileId, formatType)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getfilepreviewcommunityid-repositoryid-repositoryfileid-formattype)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFilePreview(communityId, repositoryId, repositoryFileId, formatType, startPageNumber, endPageNumber, result)`

Register a `ConnectApi.FilePreview` object to be returned when the matching `getFilePreview(communityId, repositoryId, repositoryFileId, formatType, startPageNumber, endPageNumber)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetFilePreview(String communityId, String repositoryId, String repositoryFileId, ConnectApi.FilePreviewFormat formatType, Integer startPageNumber, Integer endPageNumber, ConnectApi.FilePreview result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFileId_

    - : Type: String

      The ID of the repository file.

- _formatType_

    - : Type: [`ConnectApi.FilePreviewFormat`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifilepreviewformat)

      Specifies the format of the file preview. Values are:

      -   `Audio`—Preview format is MP3.
      -   `Jpg`—Preview format is JPG.
      -   `Pdf`—Preview format is PDF.
      -   `Svg`—Preview format is compressed SVG.
      -   `Thumbnail`—Preview format is 240 x 180 PNG.
      -   `ThumbnailBig`—Preview format is 720 x 480 PNG.
      -   `ThumbnailTiny`—Preview format is 120 x 90 PNG.
      -   `Video`—Preview format is MP4.

      PDF previews are available for files of type DOC, DOCX, PPT, PPTX, TEXT, XLS, and XLSX. SVG files are generated on demand.

      If you’re concerned that feature-rich SVG previews don’t work in your org, choose alternative file previews. To use JPG file previews, enter `general` in the Quick Find box in Setup. Select General Settings, and then select **Display alternative file previews**.

- _startPageNumber_

    - : Type: Integer

      The starting page number in the range of file preview URLs.

- _endPageNumber_

    - : Type: Integer

      The ending page number in the range of file preview URLs.

- _result_

    - : Type: [`ConnectApi.FilePreview`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-file-preview.md#connectapifilepreview)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFilePreview(communityId, repositoryId, repositoryFileId, formatType, startPageNumber, endPageNumber)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getfilepreviewcommunityid-repositoryid-repositoryfileid-formattype-startpagenumber-endpagenumber)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetItemType(repositoryId, repositoryItemTypeId, result)`

Register a `ConnectApi.ContentHubItemTypeDetail` object to be returned when the matching `getItemType(repositoryId, repositoryItemTypeId)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetItemType(String repositoryId, String repositoryItemTypeId, ConnectApi.ContentHubItemTypeDetail result)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryItemTypeId_

    - : Type: String

      The ID of the repository item type.

- _result_

    - : Type: [`ConnectApi.ContentHubItemTypeDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-content-hub-item-type-detail.md#connectapicontenthubitemtypedetail)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getItemType(repositoryId, repositoryItemTypeId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getitemtyperepositoryid-repositoryitemtypeid)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetItemType(communityId, repositoryId, repositoryItemTypeId, result)`

Register a `ConnectApi.ContentHubItemTypeDetail` object to be returned when the matching `getItemType(communityId, repositoryId, repositoryItemTypeId)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetItemType(String communityId, String repositoryId, String repositoryItemTypeId, ConnectApi.ContentHubItemTypeDetail result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryItemTypeId_

    - : Type: String

      The ID of the repository item type.

- _result_

    - : Type: [`ConnectApi.ContentHubItemTypeDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-content-hub-item-type-detail.md#connectapicontenthubitemtypedetail)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getItemType(communityId, repositoryId, repositoryItemTypeId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getitemtypecommunityid-repositoryid-repositoryitemtypeid)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetPreviews(repositoryId, repositoryFileId, result)`

Register a `ConnectApi.FilePreviewCollection` object to be returned when the matching `getPreviews(repositoryId, repositoryFileId)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetPreviews(String repositoryId, String repositoryFileId, ConnectApi.FilePreviewCollection result)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFileId_

    - : Type: String

      The ID of the repository file.

- _result_

    - : Type: [`ConnectApi.FilePreviewCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-file-preview-collection.md#connectapifilepreviewcollection)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getPreviews(repositoryId, repositoryFileId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getpreviewsrepositoryid-repositoryfileid)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetPreviews(communityId, repositoryId, repositoryFileId, result)`

Register a `ConnectApi.FilePreviewCollection` object to be returned when the matching `getPreviews(communityId, repositoryId, repositoryFileId)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetPreviews(String communityId, String repositoryId, String repositoryFileId, ConnectApi.FilePreviewCollection result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFileId_

    - : Type: String

      The ID of the repository file.

- _result_

    - : Type: [`ConnectApi.FilePreviewCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-file-preview-collection.md#connectapifilepreviewcollection)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getPreviews(communityId, repositoryId, repositoryFileId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getpreviewscommunityid-repositoryid-repositoryfileid)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetRepositories(result)`

Register a `ConnectApi.ContentHubRepositoryCollection` object to be returned when the matching `getRepositories()` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetRepositories(ConnectApi.ContentHubRepositoryCollection result)`



#### Parameters

- _result_

    - : Type: [`ConnectApi.ContentHubRepositoryCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-content-hub-repository-collection.md#connectapicontenthubrepositorycollection)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getRepositories()](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getrepositories)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetRepositories(communityId, result)`

Register a `getRepositories(communityId)` object to be returned when the matching `ConnectApi.ContentHubRepositoryCollection` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetRepositories(String communityId, ConnectApi.ContentHubRepositoryCollection result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _result_

    - : Type: [`ConnectApi.ContentHubRepositoryCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-content-hub-repository-collection.md#connectapicontenthubrepositorycollection)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getRepositories(communityId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getrepositoriescommunityid)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetRepositories(pageParam, pageSize, result)`

Register a `ConnectApi.ContentHubRepositoryCollection` object to be returned when the matching `getRepositories(pageParam, pageSize)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetRepositories(Integer pageParam, Integer pageSize, ConnectApi.ContentHubRepositoryCollection result)`



#### Parameters

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default page size is 25.

- _result_

    - : Type: [`ConnectApi.ContentHubRepositoryCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-content-hub-repository-collection.md#connectapicontenthubrepositorycollection)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getRepositories(pageParam, pageSize)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getrepositoriespageparam-pagesize)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetRepositories(communityId, pageParam, pageSize, result)`

Register a `ConnectApi.ContentHubRepositoryCollection` object to be returned when the matching `getRepositories(communityId, pageParam, pageSize)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetRepositories(String communityId, Integer pageParam, Integer pageSize, ConnectApi.ContentHubRepositoryCollection result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default page size is 25.

- _result_

    - : Type: [`ConnectApi.ContentHubRepositoryCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-content-hub-repository-collection.md#connectapicontenthubrepositorycollection)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getRepositories(communityId, pageParam, pageSize)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getrepositoriescommunityid-pageparam-pagesize)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetRepository(repositoryId, result)`

Register a `ConnectApi.ContentHubRepository` object to be returned when the matching `getRepository(repositoryId)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetRepository(String repositoryId, ConnectApi.ContentHubRepository result)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _result_

    - : Type: [`ConnectApi.ContentHubRepository`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-content-hub-repository.md#connectapicontenthubrepository)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getRepository(repositoryId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getrepositoryrepositoryid)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetRepository(communityId, repositoryId, result)`

Register a `ConnectApi.ContentHubRepository` object to be returned when the matching `getRepository(communityId, repositoryId)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetRepository(String communityId, String repositoryId, ConnectApi.ContentHubRepository result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _result_

    - : Type: [`ConnectApi.ContentHubRepository`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-content-hub-repository.md#connectapicontenthubrepository)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getRepository(communityId, repositoryId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getrepositorycommunityid-repositoryid)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetRepositoryFile(repositoryId, repositoryFileId, result)`

Register a `ConnectApi.RepositoryFileDetail` object to be returned when the matching `getRepositoryFile(repositoryId, repositoryFileId)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetRepositoryFile(String repositoryId, String repositoryFileId, ConnectApi.RepositoryFileDetail result)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFileId_

    - : Type: String

      The ID of the repository file.

- _result_

    - : Type: [`ConnectApi.RepositoryFileDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-file-detail.md#connectapirepositoryfiledetail)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getRepositoryFile(repositoryId, repositoryFileId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getrepositoryfilerepositoryid-repositoryfileid)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetRepositoryFile(repositoryId, repositoryFileId, includeExternalFilePermissionsInfo, result)`

Register a `ConnectApi.RepositoryFileDetail` object to be returned when the matching `getRepositoryFile(repositoryId, repositoryFileId, includeExternalFilePermissionsInfo)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetRepositoryFile(String repositoryId, String repositoryFileId, Boolean includeExternalFilePermissionsInfo, ConnectApi.RepositoryFileDetail result)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFileId_

    - : Type: String

      The ID of the repository file.

- _includeExternalFilePermissionsInfo_

    - : Type: Boolean

      Specifies whether to include permission information, such as whether the file is shared and what are the available permission types.

      Managing external file permissions is supported for Google Drive, SharePoint Online, and OneDrive for Business.

- _result_

    - : Type: [`ConnectApi.RepositoryFileDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-file-detail.md#connectapirepositoryfiledetail)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getRepositoryFile(repositoryId, repositoryFileId, includeExternalFilePermissionsInfo)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getrepositoryfilerepositoryid-repositoryfileid-includeexternalfilepermissionsinfo)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetRepositoryFile(communityId, repositoryId, repositoryFileId, result)`

Register a `ConnectApi.RepositoryFileDetail` object to be returned when the matching `getRepositoryFile(communityId, repositoryId, repositoryFileId)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetRepositoryFile(String communityId, String repositoryId, String repositoryFileId, ConnectApi.RepositoryFileDetail result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFileId_

    - : Type: String

      The ID of the repository file.

- _result_

    - : Type: [`ConnectApi.RepositoryFileDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-file-detail.md#connectapirepositoryfiledetail)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getRepositoryFile(communityId, repositoryId, repositoryFileId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getrepositoryfilecommunityid-repositoryid-repositoryfileid)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetRepositoryFile(communityId, repositoryId, repositoryFileId, includeExternalFilePermissionsInfo, result)`

Register a `ConnectApi.RepositoryFileDetail` object to be returned when the matching `getRepositoryFile(communityId, repositoryId, repositoryFileId, includeExternalFilePermissionsInfo)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetRepositoryFile(String communityId, String repositoryId, String repositoryFileId, Boolean includeExternalFilePermissionsInfo, ConnectApi.RepositoryFileDetail result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFileId_

    - : Type: String

      The ID of the repository file.

- _includeExternalFilePermissionsInfo_

    - : Type: Boolean

      Specifies whether to include permission information, such as whether the file is shared and what are the available permission types.

      Managing external file permissions is supported for Google Drive, SharePoint Online, and OneDrive for Business.

- _result_

    - : Type: [`ConnectApi.RepositoryFileDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-file-detail.md#connectapirepositoryfiledetail)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getRepositoryFile(communityId, repositoryId, repositoryFileId, includeExternalFilePermissionsInfo)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getrepositoryfilecommunityid-repositoryid-repositoryfileid-includeexternalfilepermissionsinfo)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetRepositoryFolder(repositoryId, repositoryFolderId, result)`

Register a `ConnectApi.RepositoryFolderDetail` object to be returned when the matching `getRepositoryFolder(repositoryId, repositoryFolderId)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetRepositoryFolder(String repositoryId, String repositoryFolderId, ConnectApi.RepositoryFolderDetail result)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFolderId_

    - : Type: String

      The ID of the repository folder.

- _result_

    - : Type: [`ConnectApi.RepositoryFolderDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-folder-detail.md#connectapirepositoryfolderdetail)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getRepositoryFolder(repositoryId, repositoryFolderId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getrepositoryfolderrepositoryid-repositoryfolderid)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetRepositoryFolder(communityId, repositoryId, repositoryFolderId, result)`

Register a `ConnectApi.RepositoryFolderDetail` object to be returned when the matching `getRepositoryFolder(communityId, repositoryId, repositoryFolderId)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetRepositoryFolder(String communityId, String repositoryId, String repositoryFolderId, ConnectApi.RepositoryFolderDetail result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFolderId_

    - : Type: String

      The ID of the repository folder.

- _result_

    - : Type: [`ConnectApi.RepositoryFolderDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-folder-detail.md#connectapirepositoryfolderdetail)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getRepositoryFolder(communityId, repositoryId, repositoryFolderId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getrepositoryfoldercommunityid-repositoryid-repositoryfolderid)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetRepositoryFolderItems(repositoryId, repositoryFolderId, result)`

Register a `ConnectApi.RepositoryFolderItemsCollection` object to be returned when the matching `getRepositoryFolderItems(repositoryId, repositoryFolderId)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetRepositoryFolderItems(String repositoryId, String repositoryFolderId, ConnectApi.RepositoryFolderItemsCollection result)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFolderId_

    - : Type: String

      The ID of the repository folder.

- _result_

    - : Type: [`ConnectApi.RepositoryFolderItemsCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-folder-items-collection.md#connectapirepositoryfolderitemscollection)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getRepositoryFolderItems(repositoryId, repositoryFolderId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getrepositoryfolderitemsrepositoryid-repositoryfolderid)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetRepositoryFolderItems(communityId, repositoryId, repositoryFolderId, result)`

Register a `ConnectApi.RepositoryFolderItemsCollection` object to be returned when the matching `getRepositoryFolderItems(communityId, repositoryId, repositoryFolderId)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetRepositoryFolderItems(String communityId, String repositoryId, String repositoryFolderId, ConnectApi.RepositoryFolderItemsCollection result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFolderId_

    - : Type: String

      The ID of the repository folder.

- _result_

    - : Type: [`ConnectApi.RepositoryFolderItemsCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-folder-items-collection.md#connectapirepositoryfolderitemscollection)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getRepositoryFolderItems(communityId, repositoryId, repositoryFolderId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getrepositoryfolderitemscommunityid-repositoryid-repositoryfolderid)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetRepositoryFolderItems(repositoryId, repositoryFolderId, pageParam, pageSize, result)`

Register a `ConnectApi.RepositoryFolderItemsCollection` object to be returned when the matching `getRepositoryFolderItems(repositoryId, repositoryFolderId, pageParam, pageSize)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetRepositoryFolderItems(String repositoryId, String repositoryFolderId, Integer pageParam, Integer pageSize, ConnectApi.RepositoryFolderItemsCollection result)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFolderId_

    - : Type: String

      The ID of the repository folder.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default page size is 25.

- _result_

    - : Type: [`ConnectApi.RepositoryFolderItemsCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-folder-items-collection.md#connectapirepositoryfolderitemscollection)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getRepositoryFolderItems(repositoryId, repositoryFolderId, pageParam, pageSize)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getrepositoryfolderitemsrepositoryid-repositoryfolderid-pageparam-pagesize)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetRepositoryFolderItems(communityId, repositoryId, repositoryFolderId, pageParam, pageSize, result)`

Register a `ConnectApi.RepositoryFolderItemsCollection` object to be returned when the matching `getRepositoryFolderItems(communityId, repositoryId, repositoryFolderId, pageParam, pageSize)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestGetRepositoryFolderItems(String communityId, String repositoryId, String repositoryFolderId, Integer pageParam, Integer pageSize, ConnectApi.RepositoryFolderItemsCollection result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFolderId_

    - : Type: String

      The ID of the repository folder.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default page size is 25.

- _result_

    - : Type: [`ConnectApi.RepositoryFolderItemsCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-folder-items-collection.md#connectapirepositoryfolderitemscollection)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getRepositoryFolderItems(communityId, repositoryId, repositoryFolderId, pageParam, pageSize)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#getrepositoryfolderitemscommunityid-repositoryid-repositoryfolderid-pageparam-pagesize)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestUpdateRepositoryFile(communityId, repositoryId, repositoryFileId, file, fileData, result)`

Register a `ConnectApi.RepositoryFileDetail` object to be returned when the matching `updateRepositoryFile(communityId, repositoryId, repositoryFileId, file, fileData)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestUpdateRepositoryFile(String communityId, String repositoryId, String repositoryFileId, ConnectApi.ContentHubItemInput file, ConnectApi.BinaryInput fileData, ConnectApi.RepositoryFileDetail result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFileId_

    - : Type: String

      The ID of the repository file.

- _file_

    - : Type: [`ConnectApi.ContentHubItemInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-content-hub-item.md#connectapicontenthubiteminput)

      The item type ID and fields of the item type.

- _fileData_

    - : Type: [`ConnectApi.BinaryInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md#connectapibinaryinput)

      The binary file.

- _result_

    - : Type: [`ConnectApi.RepositoryFileDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-file-detail.md#connectapirepositoryfiledetail)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [updateRepositoryFile(repositoryId, repositoryFileId, file)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#updaterepositoryfilerepositoryid-repositoryfileid-file)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestUpdateRepositoryFile(repositoryId, repositoryFileId, file, result)`

Register a `ConnectApi.RepositoryFileDetail` object to be returned when the matching `updateRepositoryFile(repositoryId, repositoryFileId, file)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestUpdateRepositoryFile(String repositoryId, String repositoryFileId, ConnectApi.ContentHubItemInput file, ConnectApi.RepositoryFileDetail result)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFileId_

    - : Type: String

      The ID of the repository file.

- _file_

    - : Type: [`ConnectApi.ContentHubItemInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-content-hub-item.md#connectapicontenthubiteminput)

      The item type ID and fields of the item type.

- _result_

    - : Type: [`ConnectApi.RepositoryFileDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-file-detail.md#connectapirepositoryfiledetail)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [updateRepositoryFile(repositoryId, repositoryFileId, file, fileData)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#updaterepositoryfilerepositoryid-repositoryfileid-file-filedata)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestUpdateRepositoryFile(repositoryId, repositoryFileId, file, fileData, result)`

Register a `ConnectApi.RepositoryFileDetail` object to be returned when the matching `updateRepositoryFile(repositoryId, repositoryFileId, file, fileData)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestUpdateRepositoryFile(String repositoryId, String repositoryFileId, ConnectApi.ContentHubItemInput file, ConnectApi.BinaryInput fileData, ConnectApi.RepositoryFileDetail result)`



#### Parameters

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFileId_

    - : Type: String

      The ID of the repository file.

- _file_

    - : Type: [`ConnectApi.ContentHubItemInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-content-hub-item.md#connectapicontenthubiteminput)

      The item type ID and fields of the item type.

- _fileData_

    - : Type: [`ConnectApi.BinaryInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md#connectapibinaryinput)

      The binary file.

- _result_

    - : Type: [`ConnectApi.RepositoryFileDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-file-detail.md#connectapirepositoryfiledetail)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [updateRepositoryFile(communityId, repositoryId, repositoryFileId, file)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#updaterepositoryfilecommunityid-repositoryid-repositoryfileid-file)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestUpdateRepositoryFile(communityId, repositoryId, repositoryFileId, file, result)`

Register a `ConnectApi.RepositoryFileDetail` object to be returned when the matching `updateRepositoryFile(communityId, repositoryId, repositoryFileId, file)` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

40.0

#### Signature

`public static Void setTestUpdateRepositoryFile(String communityId, String repositoryId, String repositoryFileId, ConnectApi.ContentHubItemInput file, ConnectApi.RepositoryFileDetail result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _repositoryId_

    - : Type: String

      The ID of the repository.

- _repositoryFileId_

    - : Type: String

      The ID of the repository file.

- _file_

    - : Type: [`ConnectApi.ContentHubItemInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-content-hub-item.md#connectapicontenthubiteminput)

      The item type ID and fields of the item type.

- _result_

    - : Type: [`ConnectApi.RepositoryFileDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-repository-file-detail.md#connectapirepositoryfiledetail)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [updateRepositoryFile(communityId, repositoryId, repositoryFileId, file, fileData)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-contenthub-static-methods.md#updaterepositoryfilecommunityid-repositoryid-repositoryfileid-file-filedata)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

