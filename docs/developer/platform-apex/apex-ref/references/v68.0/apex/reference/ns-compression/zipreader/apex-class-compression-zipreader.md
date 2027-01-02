---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89e210824bdb027df0ee9d2aae1d020b0feb81d670ce0d96dbfe37bf846a0d10
title: ZipReader Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-compression/zipreader/apex-class-compression-zipreader.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-compression-zipreader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26fd06645ed1771e79cbc14efe997b555561ba3cf7aabf4cf8a86bdaec172549
products:
  - Salesforce Platform
---

# ZipReader Class

Contains methods to get information about zip entries and to extract content for specified zip entries from the zip file.

## Namespace

[Compression](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-compression.md)

-   **[ZipReader Constructors](#zipreader-constructors)**  

-   **[ZipReader Methods](#zipreader-methods)**  


## ZipReader Constructors

The following are constructors for `ZipReader`.

-   **[ZipReader(data)](#zipreaderdata)**  


    Creates a new instance of the `ZipReader` class using the specified blob data.


### `ZipReader(data)`

Creates a new instance of the `ZipReader` class using the specified blob data.

#### Signature

`global ZipReader(Blob data)`

#### Parameters

-   **_data_**: Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/blob/apex-methods-system-blob.md#blob-class) Apex blob that contains the compressed content.

## ZipReader Methods

The following are methods for `ZipReader`.

-   **[extract(name)](#extractname)**  


    Extracts the bytes for the specified zip entry name and decompresses the content.

-   **[extract(entry)](#extractentry)**  


    Extracts the bytes for the specified zip entry and decompresses the content.

-   **[getEntries()](#getentries)**  


    Gets a list of all the entries from the zip file.

-   **[getEntriesMap()](#getentriesmap)**  


    Gets a map of names and the corresponding zip entries from the zip file.

-   **[getEntry(name)](#getentryname)**  


    Gets a zip entry for the specified name from the zip file.

-   **[getEntryNames()](#getentrynames)**  


    Gets a list of all the zip entry names from the zip file.


### `extract(name)`

Extracts the bytes for the specified zip entry name and decompresses the content.

#### Signature

`public blob extract(string name)`



#### Parameters

-   **_name_**: Type: [string](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Species the zip entry name to extract and decompress.

#### Return Value

Type: [blob](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/blob/apex-methods-system-blob.md#blob-class)

Apex blob that contains the decompressed content.

### `extract(entry)`

Extracts the bytes for the specified zip entry and decompresses the content.

#### Signature

`public blob extract(Compression.ZipEntry entry)`



#### Parameters

-   **_entry_**: Type: [Compression.ZipEntry](https://developer.salesforce.com/docs/platform/apex-ref/references/zipentry/apex-class-compression-zipentry.md#zipentry-class) Species the zip entry to extract and decompress.

#### Return Value

Type: [blob](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/blob/apex-methods-system-blob.md#blob-class)

Apex blob that contains the decompressed content.

### `getEntries()`

Gets a list of all the entries from the zip file.

#### Signature

`public List<compression.ZipEntry> getEntries()`



#### Return Value

Type: List\<[Compression.ZipEntry](https://developer.salesforce.com/docs/platform/apex-ref/references/zipentry/apex-class-compression-zipentry.md#zipentry-class)>

### `getEntriesMap()`

Gets a map of names and the corresponding zip entries from the zip file.

#### Signature

`public Map<String,Compression.ZipEntry> getEntriesMap()`



#### Return Value

Type: Map\<[string](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[Compression.ZipEntry](https://developer.salesforce.com/docs/platform/apex-ref/references/zipentry/apex-class-compression-zipentry.md#zipentry-class)>

### `getEntry(name)`

Gets a zip entry for the specified name from the zip file.

#### Signature

`public compression.ZipEntry getEntry(string name)`



#### Parameters

-   **_name_**: Type: [string](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Name of the zip entry.

#### Return Value

Type: [Compression.ZipEntry](https://developer.salesforce.com/docs/platform/apex-ref/references/zipentry/apex-class-compression-zipentry.md#zipentry-class)

Throws a `ZipException` if the specified name isn’t found.

### `getEntryNames()`

Gets a list of all the zip entry names from the zip file.

#### Signature

`public List<String> getEntryNames()`



#### Return Value

Type: List\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

