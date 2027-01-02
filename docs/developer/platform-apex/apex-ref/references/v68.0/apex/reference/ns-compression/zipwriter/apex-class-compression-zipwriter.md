---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2663f00f34142af7ef1bef5c9080f039484dd1f5838d0db65be530a8c8dc6641
title: ZipWriter Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-compression/zipwriter/apex-class-compression-zipwriter.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-compression-zipwriter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0fc3238f04e358990f9c370d0f35c2ced01765494501abb75514c48abf30e78
products:
  - Salesforce Platform
---

# ZipWriter Class

Contains methods to add zip entries, generate a zipped archive, and return the result as an Apex blob.

## Namespace

[Compression](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-compression.md)

## Example

This sample code compresses email attachments into a single file.


```apex
Compression.ZipWriter writer = new Compression.ZipWriter();

List<id> contentDocumentIds = new List<id>();

// Add IDs of documents to be compressed to contentDocumentIds 

for ( ContentVersion cv : [SELECT PathOnClient, Versiondata
                           FROM ContentVersion
                           WHERE ContentDocumentId IN :contentDocumentIds 
                           WITH USER_MODE]) 
{
      writer.addEntry(cv.PathOnClient, cv.versiondata);
}

blob zipAttachment = writer.getArchive();

Messaging.EmailFileAttachment efa = new Messaging.EmailFileAttachment();
efa.setFileName('attachments.zip');
efa.setBody(zipAttachment);

List<Messaging.EmailFileAttachment> fileAttachments = new List<Messaging.EmailFileAttachment>();
fileAttachments.add(efa);

Messaging.SingleEmailMessage email = new Messaging.SingleEmailMessage();

// Set all the other email fields, such as addresses, subject, and body

email.setFileAttachments(fileAttachments);

Messaging.sendEmail(new Messaging.SingleEmailMessage[] { email });  

```

-   **[ZipWriter Constructors](#zipwriter-constructors)**  

-   **[ZipWriter Methods](#zipwriter-methods)**  


## ZipWriter Constructors

The following are constructors for `ZipWriter`.

-   **[ZipWriter()](#zipwriter)**  


    Creates a new instance of the `ZipWriter` class.


### `ZipWriter()`

Creates a new instance of the `ZipWriter` class.

#### Signature

`global ZipWriter()`

## ZipWriter Methods

The following are methods for `ZipWriter`.

-   **[addEntry(name, data)](#addentryname-data)**  


    Adds an entry to the zip file with the specified name and content.

-   **[addEntry(prototype)](#addentryprototype)**  


    Adds a copy of the specified prototype entry to the zip file and includes details such as the zip entry name, comment, last modification time, and content.

-   **[addEntry(name, comment, modTime, method, data)](#addentryname-comment-modtime-method-data)**  


    Adds an entry to the zip file with the specified name, comment, last modification time, compression method, and content.

-   **[getArchive()](#getarchive)**  


    Compresses the zip entries and generates a ZIP archive.

-   **[getEntries()](#getentries)**  


    Gets a list of all the entries in the zip file.

-   **[getEntry(name)](#getentryname)**  


    Gets the entry with the specified name from the zip file.

-   **[getEntryNames()](#getentrynames)**  


    Gets a set of all the zip entry names in the zip file.

-   **[getLevel()](#getlevel)**  


    Gets the compression level of the zip file.

-   **[getMethod()](#getmethod)**  


    Gets the compression method of the zip file.

-   **[removeEntry(name)](#removeentryname)**  


    Removes the entry with the specified name from the zip file.

-   **[setLevel(level)](#setlevellevel)**  


    Sets the compression level of the zip file.

-   **[setMethod(method)](#setmethodmethod)**  


    Sets the compression method for the zip file.


### `addEntry(name, data)`

Adds an entry to the zip file with the specified name and content.

#### Signature

`public Compression.ZipEntry addEntry(string name, blob data)`



#### Parameters

-   **_name_**: Type: [string](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The name of the zip entry.
-   **_data_**: Type: [blob](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/blob/apex-methods-system-blob.md#blob-class) The content of the zip entry.

#### Return Value

Type: [Compression.ZipEntry](https://developer.salesforce.com/docs/platform/apex-ref/references/zipentry/apex-class-compression-zipentry.md#zipentry-class)

Zip entry added to the zip file.

### `addEntry(prototype)`

Adds a copy of the specified prototype entry to the zip file and includes details such as the zip entry name, comment, last modification time, and content.

#### Signature

`public Compression.ZipEntry addEntry(compression.ZipEntry prototype)`



#### Parameters

-   **_prototype_**: Type: [Compression.ZipEntry](https://developer.salesforce.com/docs/platform/apex-ref/references/zipentry/apex-class-compression-zipentry.md#zipentry-class) Details of the entry to be added to the zip file.

#### Return Value

Type: [Compression.ZipEntry](https://developer.salesforce.com/docs/platform/apex-ref/references/zipentry/apex-class-compression-zipentry.md#zipentry-class)

### `addEntry(name, comment, modTime, method, data)`

Adds an entry to the zip file with the specified name, comment, last modification time, compression method, and content.

#### Signature

`public Compression.ZipEntry addEntry(String name, String comment, Datetime modTime, Compression.Method method, Blob data)`



#### Parameters

-   **_name_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The name of the zip entry.
-   **_comment_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The comment about the zip entry.
-   **_modTime_**: Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class) The last modification timestamp of the zip entry.
-   **_method_**: Type: [Compression.Method](https://developer.salesforce.com/docs/platform/apex-ref/references/method/apex-enum-compression-method.md) The compression method of the zip entry, which is either `DEFLATED` or `STORED`.
-   **_data_**: Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/blob/apex-methods-system-blob.md#blob-class) The content of the zip entry.

#### Return Value

Type: [Compression.ZipEntry](https://developer.salesforce.com/docs/platform/apex-ref/references/zipentry/apex-class-compression-zipentry.md#zipentry-class)

Zip entry added to the zip file.

### `getArchive()`

Compresses the zip entries and generates a ZIP archive.

#### Signature

`public blob getArchive()`



#### Return Value

Type: [blob](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/blob/apex-methods-system-blob.md#blob-class)

Apex blob that contains the bytes of the compression operation.

### `getEntries()`

Gets a list of all the entries in the zip file.

#### Signature

`public List<Compression.ZipEntry> getEntries()`



#### Return Value

Type: List\<[Compression.ZipEntry](https://developer.salesforce.com/docs/platform/apex-ref/references/zipentry/apex-class-compression-zipentry.md#zipentry-class)>

### `getEntry(name)`

Gets the entry with the specified name from the zip file.

#### Signature

`public compression.ZipEntry getEntry(string name)`



#### Parameters

-   **_name_**: Type: [string](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Name of the zip entry to be retrieved.

#### Return Value

Type: [Compression.ZipEntry](https://developer.salesforce.com/docs/platform/apex-ref/references/zipentry/apex-class-compression-zipentry.md#zipentry-class)

### `getEntryNames()`

Gets a set of all the zip entry names in the zip file.

#### Signature

`public Set<String> getEntryNames()`



#### Return Value

Type: [Set\<String>](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/set/apex-methods-system-set.md#set-class)

### `getLevel()`

Gets the compression level of the zip file.

#### Signature

`public Compression.Level getLevel()`



#### Return Value

Type: [Compression.Level](https://developer.salesforce.com/docs/platform/apex-ref/references/level/apex-enum-compression-level.md)

Uses the `Level` enum values to indicate the compression level as `BEST_COMPRESSION`, `BEST_SPEED`, `DEFAULT_LEVEL`, or `NO_COMPRESSION`.

### `getMethod()`

Gets the compression method of the zip file.

#### Signature

`public Compression.Method getMethod()`



#### Return Value

Type: [Compression.Method](https://developer.salesforce.com/docs/platform/apex-ref/references/method/apex-enum-compression-method.md)

Uses the `Method` enum values to indicate the compression method as `DEFLATED` or `STORED`.

### `removeEntry(name)`

Removes the entry with the specified name from the zip file.

#### Signature

`public Void removeEntry(string name)`



#### Parameters

-   **_name_**: Type: [string](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Name of the zip entry to be removed. If an entry with this name isn’t found, the method throws a `ZipException` exception.

#### Return Value

Type: Void

### `setLevel(level)`

Sets the compression level of the zip file.

#### Signature

`public Compression.ZipWriter setLevel(compression.Level value)`



#### Parameters

-   **_value_**: Type: [Compression.Level](https://developer.salesforce.com/docs/platform/apex-ref/references/level/apex-enum-compression-level.md) Uses the `Level` enum to set the compression level.

#### Return Value

Type: [Compression.ZipWriter](#zipwriter-class)

Returns the zip file set with the specified compression level.

### `setMethod(method)`

Sets the compression method for the zip file.

#### Signature

`public Compression.ZipWriter setMethod(compression.Method value)`



#### Parameters

-   **_value_**: Type: [Compression.Method](https://developer.salesforce.com/docs/platform/apex-ref/references/method/apex-enum-compression-method.md) Uses the `Method` enum to set the compression method.

#### Return Value

Type: [Compression.ZipWriter](#zipwriter-class)

Returns the zip file set with the specified compression method.

