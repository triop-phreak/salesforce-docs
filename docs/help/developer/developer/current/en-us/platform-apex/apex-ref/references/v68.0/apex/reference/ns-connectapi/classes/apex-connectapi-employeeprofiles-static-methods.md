---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3eefa836f2f2283b80a5c0e1c71ca5e59286da41176251ad579a26d143b4ce8a
title: EmployeeProfiles Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-employeeprofiles-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-employeeprofiles-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c33754b3dc45ed517ba66c9bab54ee842af89423763cdda6d503d5515dbb9c8
products:
  - Salesforce Platform
---

# EmployeeProfiles Class

Get, set and crop, and delete employee banner photos and photos.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## EmployeeProfiles Methods

These methods are for `EmployeeProfiles`. All methods are static.

-   **[deleteBannerPhoto(employeeId)](#deletebannerphotoemployeeid)**  


    Delete an employee’s banner photo.

-   **[deletePhoto(employeeId)](#deletephotoemployeeid)**  


    Delete an employee’s photo.

-   **[getBannerPhoto(employeeId)](#getbannerphotoemployeeid)**  


    Get an employee’s banner photo.

-   **[getPhoto(employeeId)](#getphotoemployeeid)**  


    Get an employee’s photo.

-   **[setBannerPhoto(employeeId, fileId, versionNumber)](#setbannerphotoemployeeid-fileid-versionnumber)**  


    Set an uploaded file as an employee’s banner photo.

-   **[setBannerPhoto(employeeId, fileUpload)](#setbannerphotoemployeeid-fileupload)**  


    Set a file that hasn’t been uploaded as an employee’s banner photo.

-   **[setBannerPhotoWithAttributes(employeeId, bannerPhoto)](#setbannerphotowithattributesemployeeid-bannerphoto)**  


    Set and crop an uploaded file as an employee’s banner photo.

-   **[setBannerPhotoWithAttributes(employeeId, bannerPhoto, fileUpload)](#setbannerphotowithattributesemployeeid-bannerphoto-fileupload)**  


    Set and crop a file that hasn’t been uploaded as an employee’s banner photo.

-   **[setPhoto(employeeId, fileId, versionNumber)](#setphotoemployeeid-fileid-versionnumber)**  


    Set an uploaded file as an employee’s photo.

-   **[setPhoto(employeeId, fileUpload)](#setphotoemployeeid-fileupload)**  


    Set a file that hasn’t been uploaded as an employee’s photo.

-   **[setPhotoWithAttributes(employeeId, photo)](#setphotowithattributesemployeeid-photo)**  


    Set and crop an uploaded file as an employee’s photo.

-   **[setPhotoWithAttributes(employeeId, photo, fileUpload)](#setphotowithattributesemployeeid-photo-fileupload)**  


    Set and crop a file that hasn’t been uploaded as an employee’s photo.


### `deleteBannerPhoto(employeeId)`

Delete an employee’s banner photo.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static Void deleteBannerPhoto(String employeeId)`



#### Parameters

- _employeeId_

    - : Type: String

      ID of the employee.

#### Return Value

Type: Void

### `deletePhoto(employeeId)`

Delete an employee’s photo.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static Void deletePhoto(String employeeId)`



#### Parameters

- _employeeId_

    - : Type: String

      ID of the employee.

#### Return Value

Type: Void

### `getBannerPhoto(employeeId)`

Get an employee’s banner photo.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.BannerPhoto getBannerPhoto(String employeeId)`



#### Parameters

- _employeeId_

    - : Type: String

      ID of the employee.

#### Return Value

Type: [`ConnectApi.BannerPhoto`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-banner-photo.md)

### `getPhoto(employeeId)`

Get an employee’s photo.

#### API Version

51.0

#### Available to Guest Users

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Photo getPhoto(String employeeId)`



#### Parameters

- _employeeId_

    - : Type: String

      ID of the employee.

#### Return Value

Type: [`ConnectApi.Photo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-photo.md)

### `setBannerPhoto(employeeId, fileId, versionNumber)`

Set an uploaded file as an employee’s banner photo.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.BannerPhoto setBannerPhoto(String employeeId, String fileId, Integer versionNumber)`



#### Parameters

- _employeeId_

    - : Type: String

      ID of the employee.

- _fileId_

    - : Type: String

      ID of the uploaded file to use as the employee banner photo. The file must be an image and be smaller than 2 GB.

- _versionNumber_

    - : Type: Integer

      Version number of the file. Specify an existing version number or, to get the latest version, specify `null`.

#### Return Value

Type: [`ConnectApi.BannerPhoto`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-banner-photo.md#connectapibannerphoto)

### `setBannerPhoto(employeeId, fileUpload)`

Set a file that hasn’t been uploaded as an employee’s banner photo.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.BannerPhoto setBannerPhoto(String employeeId, ConnectApi.BinaryInput fileUpload)`



#### Parameters

- _employeeId_

    - : Type: String

      ID of the employee.

- _fileUpload_

    - : Type: [`ConnectApi.Binary​​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md)

      File to use as the photo. The content type must be usable as an image.

#### Return Value

Type: [`ConnectApi.BannerPhoto`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-banner-photo.md#connectapibannerphoto)

#### Usage

Photos are processed asynchronously and might not be visible right away.

### `setBannerPhotoWithAttributes(employeeId, bannerPhoto)`

Set and crop an uploaded file as an employee’s banner photo.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.BannerPhoto setBannerPhotoWithAttributes(String employeeId, ConnectApi.BannerPhotoInput bannerPhoto)`



#### Parameters

- _employeeId_

    - : Type: String

      ID of the employee.

- _bannerPhoto_

    - : Type: [`ConnectApi.BannerPhotoInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-banner-photo.md)

      A `ConnectApi.BannerPhotoInput` object that specifies the ID and version of the file, and how to crop the file.

#### Return Value

Type: [`ConnectApi.BannerPhoto`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-banner-photo.md#connectapibannerphoto)

#### Usage

Photos are processed asynchronously and might not be visible right away.

### `setBannerPhotoWithAttributes(employeeId, bannerPhoto, fileUpload)`

Set and crop a file that hasn’t been uploaded as an employee’s banner photo.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.BannerPhoto setBannerPhotoWithAttributes(String employeeId, ConnectApi.BannerPhotoInput bannerPhoto, ConnectApi.BinaryInput fileUpload)`



#### Parameters

- _employeeId_

    - : Type: String

      ID of the employee.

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

### `setPhoto(employeeId, fileId, versionNumber)`

Set an uploaded file as an employee’s photo.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Photo setPhoto(String employeeId, String fileId, Integer versionNumber)`



#### Parameters

- _employeeId_

    - : Type: String

      ID of the employee.

- _fileId_

    - : Type: String

      ID of the uploaded file to use as the employee photo. The file must be an image and be smaller than 2 GB.

- _versionNumber_

    - : Type: Integer

      Version number of the file. Specify an existing version number or, to get the latest version, specify `null`.

#### Return Value

Type: [`ConnectApi.Photo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-photo.md)

#### Usage

Photos are processed asynchronously and might not be visible right away.

### `setPhoto(employeeId, fileUpload)`

Set a file that hasn’t been uploaded as an employee’s photo.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Photo setPhoto(String employeeId, ConnectApi.BinaryInput fileUpload)`



#### Parameters

- _employeeId_

    - : Type: String

      ID of the employee.

- _fileUpload_

    - : Type: [`ConnectApi.Binary​​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md)

      File to use as the photo. The content type must be usable as an image.

#### Return Value

Type: [`ConnectApi.Photo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-photo.md)

#### Usage

Photos are processed asynchronously and might not be visible right away.

### `setPhotoWithAttributes(employeeId, photo)`

Set and crop an uploaded file as an employee’s photo.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Photo setPhotoWithAttributes(String employeeId, ConnectApi.PhotoInput photo)`



#### Parameters

- _employeeId_

    - : Type: String

      ID of the employee.

- _photo_

    - : Type: [`ConnectApi.PhotoInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-photoinput.md)

      A `ConnectApi.PhotoInput` object specifying the file ID, version number, and cropping parameters.

#### Return Value

Type: [`ConnectApi.Photo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-photo.md)

#### Usage

Photos are processed asynchronously and might not be visible right away.

### `setPhotoWithAttributes(employeeId, photo, fileUpload)`

Set and crop a file that hasn’t been uploaded as an employee’s photo.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Photo setPhotoWithAttributes(String employeeId, ConnectApi.PhotoInput photo, ConnectApi.BinaryInput fileUpload)`



#### Parameters

- _employeeId_

    - : Type: String

      ID of the employee.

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

