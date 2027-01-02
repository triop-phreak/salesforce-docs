---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9997c5d577904b7265a0ab2fac1b9b3c4e592584e3cd3f00dbd070aa5abd8afe
title: Class File
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.io.File.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68145f713b557a314931a1d02fe6d129716805b86881cf77a5ff1e48186484c6
products:
  - B2C Commerce
---

# Class File

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.io.File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)

Represents a file resource accessible from scripting. As with
`java.io.File`, a `File` is essentially an
"abstract pathname" which may or may not denote an actual file on the file
system.  Methods `createNewFile`,
`mkdir`, `mkdirs`, and `remove` are provided
to actually manipulate physical files.


File access is limited to certain virtual directories.  These directories are
a subset of those accessible through WebDAV.  As a result of this
restriction, pathnames must be one of the following forms:



- `/TEMP(/...)`
- `/IMPEX(/...)`
- `/REALMDATA(/...)`
- `/CATALOGS/[Catalog Name](https://developer.salesforce.com/...)`
- `/LIBRARIES/[Library Name](https://developer.salesforce.com/...)`


Note, that these paths are analogous to the WebDAV URIs used to access the
same directories.


The files are stored in a shared file system where multiple processes could
access the same file. The programmer has to make sure no more than one process
writes to a file at a given time.



This class provides other useful methods for listing the
children of a directory and for working with zip files.


**Note:** when this class is used with sensitive data, be careful in persisting sensitive information.


For performance reasons no more than 100,000 files (regular files and directories) should be stored in a
directory.



## Constant Summary

| Constant | Description |
| --- | --- |
| [CATALOGS](#catalogs): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CATALOGS" | Catalogs root directory. |
| [CUSTOMERPI](#customerpi): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CUSTOMERPI" | Customer Payment Instrument root directory. |
| [CUSTOMER_SNAPSHOTS](#customer_snapshots): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CUSTOMERSNAPSHOTS" | Customer snapshots root directory. |
| [DYNAMIC](#dynamic): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "DYNAMIC" | Reserved for future use. |
| [IMPEX](#impex): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "IMPEX" | Import/export root directory. |
| [LIBRARIES](#libraries): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "LIBRARIES" | Libraries root directory. |
| ~~[REALMDATA](#realmdata): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "REALMDATA"~~ | RealmData root directory. |
| [SEPARATOR](#separator): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "/" | The UNIX style '/' path separator, which must be used for files paths. |
| [STATIC](#static): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "STATIC" | Static content root directory. |
| [TEMP](#temp): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "TEMP" | Temp root directory. |

## Property Summary

| Property | Description |
| --- | --- |
| [directory](#directory): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Indicates that this file is a directory. |
| [file](#file): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Indicates if this file is a file. |
| [fullPath](#fullpath): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Return the full file path denoted by this `File`. |
| [name](#name): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the name of the file or directory denoted by this object. |
| ~~[path](#path): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~ `(read-only)` | Returns the portion of the path relative to the root directory. |
| [rootDirectoryType](#rootdirectorytype): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the root directory type, e.g. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [File](#filestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Creates a `File` from the given absolute file path in the  file namespace. |
| [File](#filefile-string)([File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Creates a `File` given a root directory and a relative path. |

## Method Summary

| Method | Description |
| --- | --- |
| [copyTo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#copytofile)([File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)) | Copy a file. |
| [createNewFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#createnewfile)() | Create file. |
| [exists](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#exists)() | Indicates if the file exists. |
| [getFullPath](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#getfullpath)() | Return the full file path denoted by this `File`. |
| [getName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#getname)() | Returns the name of the file or directory denoted by this object. |
| ~~[getPath](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#getpath)()~~ | Returns the portion of the path relative to the root directory. |
| static [getRootDirectory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#getrootdirectorystring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns a `File` representing a directory for the specified  root directory type. |
| [getRootDirectoryType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#getrootdirectorytype)() | Returns the root directory type, e.g. |
| [gunzip](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#gunzipfile)([File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)) | Assumes this instance is a gzip file. |
| [gzip](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#gzipfile)([File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)) | GZip this instance into a new gzip file. |
| [isDirectory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#isdirectory)() | Indicates that this file is a directory. |
| [isFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#isfile)() | Indicates if this file is a file. |
| [lastModified](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#lastmodified)() | Return the time, in milliseconds, that this file was last modified. |
| [length](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#length)() | Return the length of the file in bytes. |
| [list](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#list)() | Returns an array of strings naming the files and directories in the  directory denoted by this object. |
| [listFiles](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#listfiles)() | Returns an array of `File` objects in the directory denoted  by this `File`. |
| [listFiles](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#listfilesfunction)([Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md)) | Returns an array of `File` objects denoting the files and  directories in the directory denoted by this object that satisfy the  specified filter. |
| [md5](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#md5)() | Returns an MD5 hash of the content of the file of this instance. |
| [mkdir](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#mkdir)() | Creates a directory. |
| [mkdirs](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#mkdirs)() | Creates a directory, including, its parent directories, as needed. |
| [remove](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#remove)() | Deletes the file or directory denoted by this object. |
| [renameTo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#renametofile)([File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)) | Rename file. |
| [unzip](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#unzipfile)([File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)) | Assumes this instance is a zip file. |
| [zip](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#zipfile)([File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)) | Zip this instance into a new zip file. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### CATALOGS

- CATALOGS: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CATALOGS"
  - : Catalogs root directory.


---

### CUSTOMERPI

- CUSTOMERPI: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CUSTOMERPI"
  - : Customer Payment Instrument root directory.


---

### CUSTOMER_SNAPSHOTS

- CUSTOMER_SNAPSHOTS: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CUSTOMERSNAPSHOTS"
  - : Customer snapshots root directory.


---

### DYNAMIC

- DYNAMIC: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "DYNAMIC"
  - : Reserved for future use.


---

### IMPEX

- IMPEX: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "IMPEX"
  - : Import/export root directory.


---

### LIBRARIES

- LIBRARIES: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "LIBRARIES"
  - : Libraries root directory.


---

### REALMDATA

- ~~REALMDATA: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "REALMDATA"~~
  - : RealmData root directory.

    **Deprecated:**
**warning:** Folder to be removed.

---

### SEPARATOR

- SEPARATOR: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "/"
  - : The UNIX style '/' path separator, which must be used for files paths.


---

### STATIC

- STATIC: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "STATIC"
  - : Static content root directory.


---

### TEMP

- TEMP: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "TEMP"
  - : Temp root directory.


---

## Property Details

### directory
- directory: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Indicates that this file is a directory.


---

### file
- file: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Indicates if this file is a file.


---

### fullPath
- fullPath: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Return the full file path denoted by this `File`.
      This value will be the same regardless of which constructor was
      used to create this `File`.



---

### name
- name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the name of the file or directory denoted by this object. This is
      just the last name in the pathname's name sequence. If the pathname's
      name sequence is empty, then the empty string is returned.



---

### path
- ~~path: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~ `(read-only)`
  - : Returns the portion of the path relative to the root directory.

    **Deprecated:**
**warning:** Use [getFullPath()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#getfullpath) to access the full path.
            This method does not return the correct path for files
            in the CATALOGS or LIBRARIES virtual directories.

---

### rootDirectoryType
- rootDirectoryType: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the root directory type, e.g. "IMPEX" represented by this
      `File`.



---

## Constructor Details

### File(String)
- File(absPath: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Creates a `File` from the given absolute file path in the
      file namespace.  If the specified path is not a valid accessible path,
      an exception will be thrown.
      
      
      The passed path should use the forward slash '/' as the path
      separator and begin with a leading slash.  However, if a leading slash
      is not provided, or the backslash character is used as the separator,
      these problems will be fixed.  The normalized value will then be returned
      by [getFullPath()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#getfullpath).


    **Parameters:**
    - absPath - the absolute file path  throws IOException


---

### File(File, String)
- File(rootDir: [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md), relPath: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Creates a `File` given a root directory and a relative path.

    **Parameters:**
    - rootDir - File object representing root directory
    - relPath - relative file path


---

## Method Details

### copyTo(File)
- copyTo(file: [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)): [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)
  - : Copy a file. Directories cannot be copied. This method cannot be used from storefront requests.

    **Parameters:**
    - file - the File object to copy to

    **Returns:**
    - a reference to the copied file.

    **Throws:**
    - IOException - if there is an interruption during file copy.
    - FileAlreadyExistsException - if the file to copy to already exists
    - UnsupportedOperationException - if invoked from a storefront request


---

### createNewFile()
- createNewFile(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Create file.

    **Returns:**
    - boolean, true - if file has been created, false - file already exists

    **Throws:**
    - Exception - 


---

### exists()
- exists(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Indicates if the file exists.

    **Returns:**
    - true if file exists, false otherwise.


---

### getFullPath()
- getFullPath(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Return the full file path denoted by this `File`.
      This value will be the same regardless of which constructor was
      used to create this `File`.


    **Returns:**
    - the full file path.


---

### getName()
- getName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the name of the file or directory denoted by this object. This is
      just the last name in the pathname's name sequence. If the pathname's
      name sequence is empty, then the empty string is returned.


    **Returns:**
    - The name of the file or directory denoted by this object.


---

### getPath()
- ~~getPath(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~
  - : Returns the portion of the path relative to the root directory.

    **Returns:**
    - the relative file path, possibly blank but not null.

    **Deprecated:**
**warning:** Use [getFullPath()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#getfullpath) to access the full path.
            This method does not return the correct path for files
            in the CATALOGS or LIBRARIES virtual directories.

---

### getRootDirectory(String, String...)
- static getRootDirectory(rootDir: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), args: [String...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)
  - : Returns a `File` representing a directory for the specified
      root directory type. If the root directory
      type is CATALOGS or LIBRARIES, then an additional argument representing
      the specific catalog or library must be provided.  Otherwise, no
      additional arguments are needed.


    **Parameters:**
    - rootDir - root directory type (see the constants defined in this class)
    - args - root directory specific arguments

    **Returns:**
    - File object representing the directory


---

### getRootDirectoryType()
- getRootDirectoryType(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the root directory type, e.g. "IMPEX" represented by this
      `File`.


    **Returns:**
    - root directory type


---

### gunzip(File)
- gunzip(root: [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)): void
  - : Assumes this instance is a gzip file. Unzipping it will
      explode the contents in the directory passed in (root).


    **Parameters:**
    - root - a File indicating root. root must be a directory.

    **Throws:**
    - Exception - if the zip files contents can't be exploded.


---

### gzip(File)
- gzip(outputZipFile: [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)): void
  - : GZip this instance into a new gzip file. If you're zipping a file, then a single entry, the instance,
      is included in the output gzip file. Note that a new File is created. GZipping directories is not supported.
      This file is never modified.


    **Parameters:**
    - outputZipFile - the zip file created.

    **Throws:**
    - IOException - if the zip file can't be created.


---

### isDirectory()
- isDirectory(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Indicates that this file is a directory.

    **Returns:**
    - true if the file is a directory, false otherwise.


---

### isFile()
- isFile(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Indicates if this file is a file.

    **Returns:**
    - true if the file is a file, false otherwise.


---

### lastModified()
- lastModified(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Return the time, in milliseconds, that this file was last modified.

    **Returns:**
    - the time, in milliseconds, that this file was last modified.


---

### length()
- length(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Return the length of the file in bytes.

    **Returns:**
    - the file length in bytes.


---

### list()
- list(): [String\[\]](TopLevel.String.md)
  - : Returns an array of strings naming the files and directories in the
      directory denoted by this object.
      
      
      
      If this object does not denote a directory, then this method returns
      `null`. Otherwise an array of strings is returned, one for
      each file or directory in the directory. Names denoting the directory
      itself and the directory's parent directory are not included in the
      result. Each string is a file name rather than a complete path.
      
      
      
      There is no guarantee that the name strings in the resulting array will
      appear in any specific order; they are not, in particular, guaranteed to
      appear in alphabetical order.


    **Returns:**
    - An array of strings naming the files and directories in the
              directory denoted by this `File`. The array will be
              empty if the directory is empty. Returns `null` if
              this `File` does not denote a directory.



---

### listFiles()
- listFiles(): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : Returns an array of `File` objects in the directory denoted
      by this `File`.
      
      
      
      If this `File` does not denote a directory, then this method
      returns `null`. Otherwise an array of `File`
      objects is returned, one for each file or directory in the directory.
      Files denoting the directory itself and the directory's parent directory
      are not included in the result.
      
      
      
      There is no guarantee that the files in the resulting array will appear
      in any specific order; they are not, in particular, guaranteed to appear
      in alphabetical order. Example usage:
      
      
      
      `
       // Assume "foo" is an accessible directory.
      
       var this_directory : dw.io.File = new File("foo");
      
       
      
       // Find all files in directory foo, one level "down".
      
       // listFiles() will _not_ traverse subdirectories.
      
      var folder : dw.util.List = this_directory.listFiles();
      
      var first_element : dw.io.File = folder[0];
      
      
      
      function modification_comparison(lhs : File, rhs : File) 
      
      {
      
      &nbsp;&nbsp;return lhs.lastModified() < rhs.lastModified();
      
      }
      
      
      
      function lexigraphic_comparison(lhs: File, rhs : File)
      
      {
      
      &nbsp;&nbsp;return lhs.getName() < rhs.getName();
      
      }
      
      
      
      var time_ordered_folder : dw.util.ArrayList = folder.sort(modification_comparison);
      
      var alphabetic_folder : dw.util.ArrayList = folder.sort(lexigraphic_comparison); 
      
      `


    **Returns:**
    - a list of `File` objects or `null` if
              this is not a directory.



---

### listFiles(Function)
- listFiles(filter: [Function](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Function.md)): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : Returns an array of `File` objects denoting the files and
      directories in the directory denoted by this object that satisfy the
      specified filter. The behavior of this method is the same as that of the
      `[listFiles()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md#listfiles)` method, except that the files in the
      returned array must satisfy the filter. The filter is a Javascript
      function which accepts one argument, a `File`, and returns
      true or false depending on whether the file meets the filter conditions.
      If the given `filter` is `null` then all files
      are accepted. Otherwise, a file satisfies the filter if and only if the
      filter returns `true`. Example usage:
      
      
      
      `
       // Assume "foo" is an accessible directory.
      
       var this_directory : dw.io.File = new File("foo");
      
       
      
       function longer_than_3(candidate : dw.io.File)
      
       {
      
       &nbsp;&nbsp;return candidate.getName().length > 3;
      
       }
      
       
      
       // Find all files in directory foo, one level "down",
      
       // such that the filename is longer than 3 characters.
      
       var folder_long_names : dw.util.List = this_directory.listFiles(longer_than_3);
      
       `


    **Parameters:**
    - filter - a Javascript function which accepts a `File`             argument and returns `true` or `false`.

    **Returns:**
    - list of `File` objects or `null` if
              this is not a directory



---

### md5()
- md5(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns an MD5 hash of the content of the file of this instance.

    **Returns:**
    - The MD5 hash of the file's content.

    **Throws:**
    - Exception - if the file could not be read or is a directory.


---

### mkdir()
- mkdir(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Creates a directory.

    **Returns:**
    - true if file creation succeeded, false otherwise.


---

### mkdirs()
- mkdirs(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Creates a directory, including, its parent directories, as needed.

    **Returns:**
    - true if file creation succeeded, false otherwise.


---

### remove()
- remove(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Deletes the file or directory denoted by this object. If this File
      represents a directory, then the directory must be empty in order to be
      deleted.


    **Returns:**
    - true if file deletion succeeded, false otherwise


---

### renameTo(File)
- renameTo(file: [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Rename file.

    **Parameters:**
    - file - the File object to rename to

    **Returns:**
    - boolean, true - if file rename succeeded, false - failed


---

### unzip(File)
- unzip(root: [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)): void
  - : Assumes this instance is a zip file. Unzipping it will
      explode the contents in the directory passed in (root).


    **Parameters:**
    - root - a File indicating root. root must be a directory.

    **Throws:**
    - Exception - if the zip files contents can't be exploded.


---

### zip(File)
- zip(outputZipFile: [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)): void
  - : Zip this instance into a new zip file. If you're zipping a directory,
      the directory itself and all its children files to any level (any number of subdirectories)
      are included in the zip file. The directory will be the only entry in the archive (single root).
      If you're zipping a file, then a single entry, the instance,
      is included in the output zip file. Note that a new File is created.
      This file is never modified.


    **Parameters:**
    - outputZipFile - the zip file created.

    **Throws:**
    - IOException - if the zip file can't be created.


---


