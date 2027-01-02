---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b55b2becc24eb8441661243862f7831ba4a8ef0f96a763a10a796dd71cf20a4e
title: Class FTPClient
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.net.FTPClient.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 671c3b9a1a26590b629d9fdb04ab548379c7a36d3c6658e0623c4e4f96503994
products:
  - B2C Commerce
---

# Class FTPClient

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.net.FTPClient](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md)

The FTPClient class supports the FTP commands CD, GET, PUT, DEL, MKDIR, RENAME, and LIST. The FTP connection is
established using passive transfer mode (PASV). The transfer of files can be text or binary.


**Note:** when this class is used with sensitive data, be careful in persisting sensitive information to disk.


An example usage is as follows:




```

 var ftp : FTPClient = new dw.net.FTPClient();
 ftp.connect("my.ftp-server.com", "username", "password");
 var data : String = ftp.get("simple.txt");
 ftp.disconnect();
```



The default connection timeout depends on the script context timeout and will be set to a maximum of 30 seconds
(default script context timeout is 10 seconds within storefront requests and 15 minutes within jobs).


**IMPORTANT NOTE:** Before you can make an outbound FTP connection, the FTP server IP address must be enabled for
outbound traffic at the Commerce Cloud Digital firewall for your POD. Please file a support request to request a new firewall
rule.


**Deprecated:**
**warning:** The FTPClient is deprecated. Use [SFTPClient](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md) for a secure alternative.

## Constant Summary

| Constant | Description |
| --- | --- |
| ~~[DEFAULT_GET_FILE_SIZE](#default_get_file_size): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 5242880~~ | The default size for `get()` returning a File is 5MB |
| ~~[DEFAULT_GET_STRING_SIZE](#default_get_string_size): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2097152~~ | The default size for `get()` returning a String is 2MB |
| [MAX_GET_FILE_SIZE](#max_get_file_size): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 209715200 | The maximum size for `get()` returning a File is forty times the default size for getting a file. |
| [MAX_GET_STRING_SIZE](#max_get_string_size): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 10485760 | The maximum size for `get()` returning a String is five times the default size for getting a String. |

## Property Summary

| Property | Description |
| --- | --- |
| [connected](#connected): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Identifies if the FTP client is currently connected to the FTP server. |
| [replyCode](#replycode): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the reply code from the last FTP action. |
| [replyMessage](#replymessage): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the string message from the last FTP action. |
| [timeout](#timeout): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | Returns the timeout for this client, in milliseconds. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [FTPClient](#ftpclient)() | Constructs the FTPClient instance. |

## Method Summary

| Method | Description |
| --- | --- |
| [cd](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#cdstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Changes the current directory on the remote server to the given path. |
| [connect](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#connectstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Connects and logs on to an FTP Server as "anonymous" and returns a boolean indicating success or failure. |
| [connect](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#connectstring-number)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Connects and logs on to an FTP Server as "anonymous" and returns a boolean indicating success or failure. |
| [connect](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#connectstring-number-string-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Connects and logs on to an FTP server and returns a boolean indicating success or failure. |
| [connect](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#connectstring-string-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Connects and logs on to an FTP server and returns a boolean indicating success or failure. |
| [del](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#delstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Deletes the remote file on the server identified by the path parameter. |
| [disconnect](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#disconnect)() | The method first logs the current user out from the server and then disconnects from the server. |
| [get](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#getstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Reads the content of a remote file and returns it as a string using "ISO-8859-1" encoding to read it. |
| ~~[get](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#getstring-number)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))~~ | Reads the content of a remote file and returns it as a string using "ISO-8859-1" encoding to read it. |
| [get](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#getstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Reads the content of a remote file and returns it as string using the passed encoding. |
| [get](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#getstring-string-file)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)) | Reads the content of a remote file and creates a local copy in the given file using the passed string encoding to  read the file content and using the system standard encoding "UTF-8" to write the file. |
| ~~[get](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#getstring-string-file-number)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))~~ | Reads the content of a remote file and creates a local copy in the given file using the passed string encoding to  read the file content and using the system standard encoding "UTF-8" to write the file. |
| ~~[get](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#getstring-string-number)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))~~ | Reads the content of a remote file and returns it as a string using the specified encoding. |
| [getBinary](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#getbinarystring-file)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)) | Reads the content of a remote file and creates a local copy in the given file. |
| ~~[getBinary](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#getbinarystring-file-number)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))~~ | Reads the content of a remote file and creates a local copy in the given file. |
| [getConnected](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#getconnected)() | Identifies if the FTP client is currently connected to the FTP server. |
| [getReplyCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#getreplycode)() | Returns the reply code from the last FTP action. |
| [getReplyMessage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#getreplymessage)() | Returns the string message from the last FTP action. |
| [getTimeout](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#gettimeout)() | Returns the timeout for this client, in milliseconds. |
| [list](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#list)() | Returns a list of FTPFileInfo objects containing information about the files in the current directory. |
| [list](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#liststring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns a list of FTPFileInfo objects containing information about the files in the remote directory defined by  the given path. |
| [mkdir](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#mkdirstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Creates a directory |
| [put](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#putstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Puts the specified content to the specified full path using "ISO-8859-1" encoding. |
| [put](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#putstring-string-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Put the given content to a file on the given full path on the FTP server. |
| [putBinary](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#putbinarystring-file)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)) | Put the content of the given file into a file on the remote FTP server with the given full path. |
| [removeDirectory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#removedirectorystring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Deletes the remote directory on the server identified by the path parameter. |
| [rename](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#renamestring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Renames an existing file. |
| [setTimeout](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#settimeoutnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Sets the timeout for connections made with the FTP client to the given number of milliseconds. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### DEFAULT_GET_FILE_SIZE

- ~~DEFAULT_GET_FILE_SIZE: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 5242880~~
  - : The default size for `get()` returning a File is 5MB

    **Deprecated:**
**warning:** The default size is not supported anymore. The `get()` methods returning a file will
            always try to return [MAX_GET_FILE_SIZE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#max_get_file_size) bytes instead.

---

### DEFAULT_GET_STRING_SIZE

- ~~DEFAULT_GET_STRING_SIZE: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2097152~~
  - : The default size for `get()` returning a String is 2MB

    **Deprecated:**
**warning:** The default size is not supported anymore. The `get()` methods returning a String will
            always try to return [MAX_GET_STRING_SIZE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#max_get_string_size) bytes instead.

---

### MAX_GET_FILE_SIZE

- MAX_GET_FILE_SIZE: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 209715200
  - : The maximum size for `get()` returning a File is forty times the default size for getting a file. The
      largest file allowed is 200MB.



---

### MAX_GET_STRING_SIZE

- MAX_GET_STRING_SIZE: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 10485760
  - : The maximum size for `get()` returning a String is five times the default size for getting a String.
      The largest String allowed is 10MB.



---

## Property Details

### connected
- connected: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Identifies if the FTP client is currently connected to the FTP server.


---

### replyCode
- replyCode: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the reply code from the last FTP action.


---

### replyMessage
- replyMessage: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the string message from the last FTP action.


---

### timeout
- timeout: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the timeout for this client, in milliseconds.


---

## Constructor Details

### FTPClient()
- FTPClient()
  - : Constructs the FTPClient instance.


---

## Method Details

### cd(String)
- cd(path: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Changes the current directory on the remote server to the given path.

    **Parameters:**
    - path - the new current directory

    **Returns:**
    - true if the directory change was okay


---

### connect(String)
- connect(host: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Connects and logs on to an FTP Server as "anonymous" and returns a boolean indicating success or failure.

    **Parameters:**
    - host - Name of the FTP sever

    **Returns:**
    - true when connection is successful, false otherwise.


---

### connect(String, Number)
- connect(host: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), port: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Connects and logs on to an FTP Server as "anonymous" and returns a boolean indicating success or failure.

    **Parameters:**
    - host - Name of the FTP sever
    - port - Port for FTP server

    **Returns:**
    - true when connection is successful, false otherwise.


---

### connect(String, Number, String, String)
- connect(host: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), port: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), user: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), password: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Connects and logs on to an FTP server and returns a boolean indicating success or failure.

    **Parameters:**
    - host - Name of the FTP sever
    - port - Port for FTP server
    - user - Username for the login
    - password - Password for the login

    **Returns:**
    - true when connection is successful, false otherwise.


---

### connect(String, String, String)
- connect(host: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), user: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), password: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Connects and logs on to an FTP server and returns a boolean indicating success or failure.

    **Parameters:**
    - host - Name of the FTP sever
    - user - Username for the login
    - password - Password for the login

    **Returns:**
    - true when connection is successful, false otherwise.


---

### del(String)
- del(path: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Deletes the remote file on the server identified by the path parameter.

    **Parameters:**
    - path - the path to the file.

    **Returns:**
    - true if the file was successfully deleted, false otherwise.


---

### disconnect()
- disconnect(): void
  - : The method first logs the current user out from the server and then disconnects from the server.


---

### get(String)
- get(path: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Reads the content of a remote file and returns it as a string using "ISO-8859-1" encoding to read it. Read at
      most MAX\_GET\_STRING\_SIZE bytes.


    **Parameters:**
    - path - remote path of the file to be read.

    **Returns:**
    - the contents of the file or null if an error occurred while reading the file.


---

### get(String, Number)
- ~~get(path: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), maxGetSize: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~
  - : Reads the content of a remote file and returns it as a string using "ISO-8859-1" encoding to read it. Read at
      most maxGetSize characters.


    **Parameters:**
    - path - remote path of the file to be read.
    - maxGetSize - the maximum bytes fetched from the remote file.

    **Returns:**
    - the contents of the file or null if an error occurred while reading the file.

    **Deprecated:**
**warning:** The maxGetSize attribute is not supported anymore. Use the method [get(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#getstring) instead.

---

### get(String, String)
- get(path: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), encoding: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Reads the content of a remote file and returns it as string using the passed encoding. Read at most
      MAX\_GET\_STRING\_SIZE characters.


    **Parameters:**
    - path - remote path of the file to be read.
    - encoding - an ISO 8859 character encoding labeled as a string, e.g. "ISO-8859-1"

    **Returns:**
    - the contents of the file or null if an error occurred while reading the file.


---

### get(String, String, File)
- get(path: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), encoding: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), file: [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Reads the content of a remote file and creates a local copy in the given file using the passed string encoding to
      read the file content and using the system standard encoding "UTF-8" to write the file. Copies at most
      MAX\_GET\_FILE\_SIZE bytes.


    **Parameters:**
    - path - remote path of the file to be read.
    - encoding - the encoding to use.
    - file - the local file name

    **Returns:**
    - true if remote file is fetched and copied into local file.


---

### get(String, String, File, Number)
- ~~get(path: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), encoding: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), file: [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md), maxGetSize: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)~~
  - : Reads the content of a remote file and creates a local copy in the given file using the passed string encoding to
      read the file content and using the system standard encoding "UTF-8" to write the file. Copies at most maxGetSize
      bytes.


    **Parameters:**
    - path - remote path of the file to be read.
    - encoding - the encoding to use.
    - file - the local file name
    - maxGetSize - the maximum number of bytes to fetch

    **Returns:**
    - true if remote file is fetched and copied into local file.

    **Deprecated:**
**warning:** The maxGetSize attribute is not supported anymore. Use the method [get(String, String, File)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#getstring-string-file)
            instead.

---

### get(String, String, Number)
- ~~get(path: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), encoding: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), maxGetSize: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~
  - : Reads the content of a remote file and returns it as a string using the specified encoding. Returns at most
      maxGetSize characters.


    **Parameters:**
    - path - remote path of the file to be read.
    - encoding - the encoding to use.
    - maxGetSize - the maximum bytes fetched from the remote file.

    **Returns:**
    - the contents of the file or null if an error occurred while reading the file.

    **Deprecated:**
**warning:** The maxGetSize attribute is not supported anymore. Use the method [get(String, String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#getstring-string)
            instead.

---

### getBinary(String, File)
- getBinary(path: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), file: [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Reads the content of a remote file and creates a local copy in the given file. Copies at most MAX\_GET\_FILE\_SIZE
      bytes. The FTP transfer is done in Binary mode.


    **Parameters:**
    - path - remote path of the file to be read.
    - file - the local file name

    **Returns:**
    - true if remote file is fetched and copied into local file.


---

### getBinary(String, File, Number)
- ~~getBinary(path: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), file: [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md), maxGetSize: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)~~
  - : Reads the content of a remote file and creates a local copy in the given file. Copies at most maxGetSize bytes.
      The FTP transfer is done in Binary mode.


    **Parameters:**
    - path - remote path of the file to be read.
    - file - the local file name
    - maxGetSize - the maximum number of bytes to fetch

    **Returns:**
    - true if remote file is fetched and copied into local file.

    **Deprecated:**
**warning:** The maxGetSize attribute is not supported anymore. Use the method [getBinary(String, File)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#getbinarystring-file)
            instead.

---

### getConnected()
- getConnected(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if the FTP client is currently connected to the FTP server.

    **Returns:**
    - true if the client is currently connected.


---

### getReplyCode()
- getReplyCode(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the reply code from the last FTP action.

    **Returns:**
    - the reply code from the last FTP action.


---

### getReplyMessage()
- getReplyMessage(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the string message from the last FTP action.

    **Returns:**
    - the string message from the last FTP action.


---

### getTimeout()
- getTimeout(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the timeout for this client, in milliseconds.

    **Returns:**
    - the timeout in milliseconds


---

### list()
- list(): [FTPFileInfo\[\]](dw.net.FTPFileInfo.md)
  - : Returns a list of FTPFileInfo objects containing information about the files in the current directory.

    **Returns:**
    - list of objects with remote file information.


---

### list(String)
- list(path: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [FTPFileInfo\[\]](dw.net.FTPFileInfo.md)
  - : Returns a list of FTPFileInfo objects containing information about the files in the remote directory defined by
      the given path.


    **Parameters:**
    - path - the remote path from which the file info is listed.

    **Returns:**
    - list of objects with remote file information.


---

### mkdir(String)
- mkdir(path: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Creates a directory

    **Parameters:**
    - path - the path to the directory to create.

    **Returns:**
    - true if the directory was successfully created, false otherwise.


---

### put(String, String)
- put(path: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), content: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Puts the specified content to the specified full path using "ISO-8859-1" encoding. The full path must include the
      path and the file name. If the content of a local file is to be uploaded, please use method
      [putBinary(String, File)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#putbinarystring-file) instead.


    **Parameters:**
    - path - full path on the remote FTP server where the file will be stored.
    - content - the content to put.

    **Returns:**
    - true or false indicating success or failure.


---

### put(String, String, String)
- put(path: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), content: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), encoding: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Put the given content to a file on the given full path on the FTP server. The full path must include the path and
      the file name. The transformation from String into binary data is done via the encoding provided with the method
      call. If the content of a local file is to be uploaded, please use method [putBinary(String, File)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.FTPClient.md#putbinarystring-file)
      instead.


    **Parameters:**
    - path - the full path on the remote FTP server where the file will be stored.
    - content - the content to put.
    - encoding - the encoding to use.

    **Returns:**
    - true or false indicating success or failure.


---

### putBinary(String, File)
- putBinary(path: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), file: [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Put the content of the given file into a file on the remote FTP server with the given full path. The full path
      must include the path and the file name.


    **Parameters:**
    - path - the full path on the remote FTP server where the file will be stored.
    - file - the file on the local system, which content is send to the remote FTP server.

    **Returns:**
    - true or false indicating success or failure.


---

### removeDirectory(String)
- removeDirectory(path: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Deletes the remote directory on the server identified by the path parameter. In order to delete the directory
      successfully the directory needs to be empty, otherwise the removeDirectory() method will return false.


    **Parameters:**
    - path - the path to the directory.

    **Returns:**
    - true if the directory was successfully deleted, false otherwise.


---

### rename(String, String)
- rename(from: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), to: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Renames an existing file.

    **Parameters:**
    - from - the file that will be renamed.
    - to - the name of the new file.

    **Returns:**
    - true if the file was successfully renamed, false otherwise.


---

### setTimeout(Number)
- setTimeout(timeoutMillis: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets the timeout for connections made with the FTP client to the given number of milliseconds. If the given
      timeout is less than or equal to zero, the timeout is set to the same value as the script context timeout but
      will only be set to a maximum of 30 seconds.
      
      
      The maximum and default timeout depend on the script context timeout. The maximum timeout is set to a maximum of
      2 minutes. The default timeout for a new client is set to a maximum of 30 seconds.
      
      
      This method can be called at any time, and will affect the next connection made with this client. It is not
      possible to set the timeout for an open connection.


    **Parameters:**
    - timeoutMillis - timeout, in milliseconds, up to a maximum of 2 minutes.


---


