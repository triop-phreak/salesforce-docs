---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e339e3becce9c085fd28ea535a34787ecc50842256f89bb874e3dc9f48b39208
title: UserProfiles Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-userprofiles-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-userprofiles-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 796027556eb6bca2ed96b8fd89005c2a361eacc3176a84876a04c18c98cadf11
products:
  - Salesforce Platform
---

# UserProfiles Class

Access user profile data. The user profile data populates the profile page (also called the Chatter profile page). This data includes user information (such as address, manager, and phone number), some user capabilities (permissions), and a set of subtab apps, which are custom tabs on the profile page.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## UserProfiles Methods

These methods are for `UserProfiles`. All methods are static.

All methods in this class require Chatter and are subject to the per user, per namespace, per hour rate limit.

-   **[deleteBannerPhoto(communityId, userId)](#deletebannerphotocommunityid-userid)**  


    Delete a user’s banner photo.

-   **[deletePhoto(communityId, userId)](#deletephotocommunityid-userid)**  


    Delete a user’s photo.

-   **[getBannerPhoto(communityId, userId)](#getbannerphotocommunityid-userid)**  


    Get a user’s banner photo.

-   **[getPhoto(communityId, userId)](#getphotocommunityid-userid)**  


    Get a user’s photo.

-   **[getUserProfile(communityId, userId)](#getuserprofilecommunityid-userid)**  


    Get the user profile of the context user.

-   **[setBannerPhoto(communityId, userId, fileId, versionNumber)](#setbannerphotocommunityid-userid-fileid-versionnumber)**  


    Set an uploaded file as a user’s banner photo.

-   **[setBannerPhoto(communityId, userId, fileUpload)](#setbannerphotocommunityid-userid-fileupload)**  


    Set a file that hasn’t been uploaded as a user’s banner photo.

-   **[setBannerPhotoWithAttributes(communityId, userId, bannerPhoto)](#setbannerphotowithattributescommunityid-userid-bannerphoto)**  


    Set and crop an uploaded file as a user’s banner photo.

-   **[setBannerPhotoWithAttributes(communityId, userId, bannerPhoto, fileUpload)](#setbannerphotowithattributescommunityid-userid-bannerphoto-fileupload)**  


    Set and crop a file that hasn’t been uploaded as a user’s banner photo.

-   **[setPhoto(communityId, userId, fileId, versionNumber)](#setphotocommunityid-userid-fileid-versionnumber)**  


    Set an uploaded file as a user’s photo.

-   **[setPhoto(communityId, userId, fileUpload)](#setphotocommunityid-userid-fileupload)**  


    Set a file that hasn’t been uploaded as a user’s photo.

-   **[setPhotoWithAttributes(communityId, userId, photo)](#setphotowithattributescommunityid-userid-photo)**  


    Set and crop an uploaded file as a user’s photo.

-   **[setPhotoWithAttributes(communityId, userId, photo, fileUpload)](#setphotowithattributescommunityid-userid-photo-fileupload)**  


    Set and crop a file that hasn’t been uploaded as a user’s photo.


### `deleteBannerPhoto(communityId, userId)`

Delete a user’s banner photo.

#### API Version

36.0

#### Requires Chatter

Yes

#### Signature

`public static Void deleteBannerPhoto(String communityId, String userId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID of the user.

#### Return Value

Type: Void

### `deletePhoto(communityId, userId)`

Delete a user’s photo.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static Void deletePhoto(String communityId, String userId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for the context user or the keyword `me`.

#### Return Value

Type: Void

### `getBannerPhoto(communityId, userId)`

Get a user’s banner photo.

#### API Version

36.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.BannerPhoto getBannerPhoto(String communityId, String userId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID of the user.

#### Return Value

Type: [`ConnectApi.BannerPhoto`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-banner-photo.md#connectapibannerphoto)

### `getPhoto(communityId, userId)`

Get a user’s photo.

#### API Version

35.0

#### Available to Guest Users

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Photo getPhoto(String communityId, String userId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for a user.

#### Return Value

Type: [`ConnectApi.Photo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-photo.md)

### `getUserProfile(communityId, userId)`

Get the user profile of the context user.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UserProfile getUserProfile(String communityId, String userId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for a user.

#### Return Value

Type: [`ConnectApi.UserProfile`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-profile.md)

### `setBannerPhoto(communityId, userId, fileId, versionNumber)`

Set an uploaded file as a user’s banner photo.

#### API Version

36.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.BannerPhoto setBannerPhoto(String communityId, String userId, String fileId, Integer versionNumber)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID of the user.

- _fileId_

    - : Type: String

      ID of the uploaded file to use as the user banner. The key prefix must be 069, and the image must be smaller than 8 MB.

- _versionNumber_

    - : Type: Integer

      Version number of the file. Specify an existing version number or, to get the latest version, specify `null`.

#### Return Value

Type: [`ConnectApi.BannerPhoto`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-banner-photo.md#connectapibannerphoto)

#### Usage

Photos are processed asynchronously and might not be visible right away.

### `setBannerPhoto(communityId, userId, fileUpload)`

Set a file that hasn’t been uploaded as a user’s banner photo.

#### API Version

36.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.BannerPhoto setBannerPhoto(String communityId, String userId, ConnectApi.BinaryInput fileUpload)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID of the user.

- _fileUpload_

    - : Type: [`ConnectApi.Binary​​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md)

      File to use as the photo. The content type must be usable as an image.

#### Return Value

Type: [`ConnectApi.BannerPhoto`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-banner-photo.md#connectapibannerphoto)

#### Usage

Photos are processed asynchronously and might not be visible right away.

### `setBannerPhotoWithAttributes(communityId, userId, bannerPhoto)`

Set and crop an uploaded file as a user’s banner photo.

#### API Version

36.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.BannerPhoto setBannerPhotoWithAttributes(String communityId, String userId, ConnectApi.BannerPhotoInput bannerPhoto)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID of the user.

- _bannerPhoto_

    - : Type: [`ConnectApi.BannerPhotoInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-banner-photo.md)

      A `ConnectApi.BannerPhotoInput` object that specifies the ID and version of the file, and how to crop the file.

#### Return Value

Type: [`ConnectApi.BannerPhoto`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-banner-photo.md#connectapibannerphoto)

#### Usage

Photos are processed asynchronously and might not be visible right away.

### `setBannerPhotoWithAttributes(communityId, userId, bannerPhoto, fileUpload)`

Set and crop a file that hasn’t been uploaded as a user’s banner photo.

#### API Version

36.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.BannerPhoto setBannerPhotoWithAttributes(String communityId, String userId, ConnectApi.BannerPhotoInput bannerPhoto, ConnectApi.BinaryInput fileUpload)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID of the user.

- _bannerPhoto_

    - : Type: [`ConnectApi.BannerPhotoInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-banner-photo.md)

      A `ConnectApi.BannerPhotoInput` object specifying the cropping parameters.

- _fileUpload_

    - : Type: [`ConnectApi.Binary​​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md)

      File to use as the photo. The content type must be usable as an image.

#### Return Value

Type: [`ConnectApi.BannerPhoto`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-banner-photo.md#connectapibannerphoto)

#### Usage

Photos are processed asynchronously and might not be visible right away.

### `setPhoto(communityId, userId, fileId, versionNumber)`

Set an uploaded file as a user’s photo.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Photo setPhoto(String communityId, String userId, String fileId, Integer versionNumber)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for the context user or the keyword `me`.

- _fileId_

    - : Type: String

      ID of an uploaded file. The file must be an image, and be smaller than 2 GB.

- _versionNumber_

    - : Type: Integer

      Version number of the existing file. Specify either an existing version number, or `null` to get the latest version.

#### Return Value

Type: [`ConnectApi.Photo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-photo.md)

#### Usage

Photos are processed asynchronously and might not be visible right away.

### `setPhoto(communityId, userId, fileUpload)`

Set a file that hasn’t been uploaded as a user’s photo.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Photo setPhoto(String communityId, String userId, ConnectApi.BinaryInput fileUpload)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for the context user or the keyword `me`.

- _fileUpload_

    - : Type: [`ConnectApi.Binary​​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md)

      File to use as the photo. The content type must be usable as an image.

#### Return Value

Type: [`ConnectApi.Photo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-photo.md)

#### Usage

Photos are processed asynchronously and might not be visible right away.

### `setPhotoWithAttributes(communityId, userId, photo)`

Set and crop an uploaded file as a user’s photo.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Photo setPhotoWithAttributes(String communityId, String userId, ConnectApi.PhotoInput photo)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for the context user or the keyword `me`.

- _photo_

    - : Type: [`ConnectApi.PhotoInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-photoinput.md)

      A `ConnectApi.PhotoInput` object specifying the file ID, version number, and cropping parameters.

#### Return Value

Type: [`ConnectApi.Photo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-photo.md)

#### Usage

Photos are processed asynchronously and might not be visible right away.

### `setPhotoWithAttributes(communityId, userId, photo, fileUpload)`

Set and crop a file that hasn’t been uploaded as a user’s photo.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Photo setPhotoWithAttributes(String communityId, String userId, ConnectApi.PhotoInput photo, ConnectApi.BinaryInput fileUpload)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for the context user or the keyword `me`.

- _photo_

    - : Type: [`ConnectApi.PhotoInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-photoinput.md)

      A `ConnectApi.PhotoInput` object specifying the cropping parameters.

- _fileUpload_

    - : Type: [`ConnectApi.Binary​​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md)

      File to use as the photo. The content type must be usable as an image.

#### Return Value

Type: [`ConnectApi.Photo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-photo.md)

#### Usage

Photos are processed asynchronously and might not be visible right away.

