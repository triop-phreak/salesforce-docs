---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40478cf77f7765262327168daf7330a5958df15189d9e8c40e86601d1980e68c
title: ZipEntry Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-compression/zipentry/apex-class-compression-zipentry.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-compression-zipentry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d29c967b9dd313ea6fc62f027c4de90e480a74045b8dfe7788056b22a652465
products:
  - Salesforce Platform
---

# ZipEntry Class

Contains methods to get and set information about a zip file entry.

## Namespace

[Compression](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-compression.md)

-   **[ZipEntry Methods](#zipentry-methods)**  


## ZipEntry Methods

The following are methods for `ZipEntry`.

-   **[equals(obj)](#equalsobj)**  


    Compares this object with the specified object and returns `true` if both objects are equal; otherwise, returns `false`.

-   **[hashcode()](#hashcode)**  


    Returns the hash code value for the zip entry.

-   **[getComment()](#getcomment)**  


    Gets the comment string for the zip entry.

-   **[getCompressedSize()](#getcompressedsize)**  


    Gets the size in bytes of the compressed zip entry.

-   **[getContent()](#getcontent)**  


    Gets the content of the zip entry. This method doesn’t work with the `ZipReader` class.

-   **[getCrc()](#getcrc)**  


    Gets the cyclic redundancy check (CRC) value for the zip entry.

-   **[getLastModifiedTime()](#getlastmodifiedtime)**  


    Gets the last modification timestamp of the zip entry.

-   **[getMethod()](#getmethod)**  


    Gets the compression method of the zip entry.

-   **[getName()](#getname)**  


    Gets the name of the zip entry.

-   **[getUncompressedSize()](#getuncompressedsize)**  


    Gets the uncompressed size in bytes of the zip entry content.

-   **[setComment(comment)](#setcommentcomment)**  


    Sets the comment string for the zip entry that’s written to the Zip archive. This method doesn’t work with the `ZipReader` class.

-   **[setContent(blob)](#setcontentblob)**  


    Sets the content of the zip entry that’s written to the Zip archive. This method doesn’t work with the `ZipReader` class.

-   **[setLastModifiedTime(modTime)](#setlastmodifiedtimemodtime)**  


    Sets the last modification time of the zip entry that’s written to the Zip archive. This method doesn’t work with the `ZipReader` class.

-   **[setMethod(method)](#setmethodmethod)**  


    Sets the compression method for the zip entry that’s written to the zip archive. This method doesn’t work with the `ZipReader` class.

-   **[toString()](#tostring)**  


    Returns a string representation of the zip entry.


### `equals(obj)`

Compares this object with the specified object and returns `true` if both objects are equal; otherwise, returns `false`.

#### Signature

`public Boolean equals(Object obj)`



#### Parameters

-   **_obj_**: Type: Object

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### `hashcode()`

Returns the hash code value for the zip entry.

#### Signature

`public Integer hashcode()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### `getComment()`

Gets the comment string for the zip entry.

#### Signature

`public string getComment()`



#### Return Value

Type: [string](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `getCompressedSize()`

Gets the size in bytes of the compressed zip entry.

#### Signature

`public long getCompressedSize()`



#### Return Value

Type: [long](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/long/apex-methods-system-long.md#long-class)

### `getContent()`

Gets the content of the zip entry. This method doesn’t work with the `ZipReader` class.

#### Signature

`public blob getContent()`



#### Return Value

Type: [blob](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/blob/apex-methods-system-blob.md#blob-class)

### `getCrc()`

Gets the cyclic redundancy check (CRC) value for the zip entry.

#### Signature

`public long getCrc()`



#### Return Value

Type: [long](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/long/apex-methods-system-long.md#long-class)

### `getLastModifiedTime()`

Gets the last modification timestamp of the zip entry.

#### Signature

`public Datetime getLastModifiedTime()`



#### Return Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

### `getMethod()`

Gets the compression method of the zip entry.

#### Signature

`public Compression.Method getMethod()`



#### Return Value

Type: [Compression.Method](https://developer.salesforce.com/docs/platform/apex-ref/references/method/apex-enum-compression-method.md)

Uses values from the `Method` enum and indicates whether the zip entry has _DEFLATED_ or _STORED_ method.

### `getName()`

Gets the name of the zip entry.

#### Signature

`public string getName()`



#### Return Value

Type: [string](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `getUncompressedSize()`

Gets the uncompressed size in bytes of the zip entry content.

#### Signature

`public long getUncompressedSize()`



#### Return Value

Type: [long](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/long/apex-methods-system-long.md#long-class)

### `setComment(comment)`

Sets the comment string for the zip entry that’s written to the Zip archive. This method doesn’t work with the `ZipReader` class.

#### Signature

`public Compression.ZipEntry setComment(String comment)`



#### Parameters

-   **_comment_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [Compression.ZipEntry](#zipentry-class)

### `setContent(blob)`

Sets the content of the zip entry that’s written to the Zip archive. This method doesn’t work with the `ZipReader` class.

#### Signature

`public Compression.ZipEntry setContent(Blob blob)`



#### Parameters

-   **_blob_**: Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/blob/apex-methods-system-blob.md#blob-class)

#### Return Value

Type: [Compression.ZipEntry](#zipentry-class)

### `setLastModifiedTime(modTime)`

Sets the last modification time of the zip entry that’s written to the Zip archive. This method doesn’t work with the `ZipReader` class.

#### Signature

`public Compression.ZipEntry setLastModifiedTime(Datetime modTime)`



#### Parameters

-   **_modTime_**: Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

#### Return Value

Type: [Compression.ZipEntry](#zipentry-class)

### `setMethod(method)`

Sets the compression method for the zip entry that’s written to the zip archive. This method doesn’t work with the `ZipReader` class.

#### Signature

`public Compression.ZipEntry setMethod(Compression.Method method)`



#### Parameters

-   **_method_**: Type: [Compression.Method](https://developer.salesforce.com/docs/platform/apex-ref/references/method/apex-enum-compression-method.md) Uses the `Method` enum values and sets the compression method as `DEFLATED` or `STORED`.

#### Return Value

Type: [Compression.ZipEntry](#zipentry-class)

### `toString()`

Returns a string representation of the zip entry.

#### Signature

`public string toString()`



#### Return Value

Type: [string](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

