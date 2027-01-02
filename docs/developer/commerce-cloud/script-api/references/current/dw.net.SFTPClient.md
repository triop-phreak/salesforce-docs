---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e20b32fac026f433753eff0f363be51dc90cf6e57ab7c2cf0e8038cd716ac888
title: Class SFTPClient
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.net.SFTPClient.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2484a884a257c8dfe80d6b9071afc1f4f74cb3d5ce2cc8030f319060bd800ec
products:
  - B2C Commerce
---

# Class SFTPClient

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.net.SFTPClient](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md)

The SFTPClient class supports the SFTP commands GET, PUT, DEL, MKDIR, RENAME, and LIST. The transfer of files can be
text or binary.


**Note:** when this class is used with sensitive data, be careful in persisting sensitive information.


An example usage is as follows:




```

 var sftp : SFTPClient = new dw.net.SFTPClient();
 sftp.connect("my.sftp-server.com", "username", "password");
 var data : String = sftp.get("simple.txt");
 sftp.disconnect();
```



The default connection timeout depends on the script context timeout and will be set to a maximum of 30 seconds
(default script context timeout is 10 seconds within storefront requests and 15 minutes within jobs).


**IMPORTANT NOTE:** Before you can make an outbound SFTP connection to a port other than 22, the SFTP server IP address must be enabled
for outbound traffic at the Commerce Cloud Digital firewall for your POD. Please file a support request to request a new firewall
rule.


SSH Version 2 is supported with the following algorithms:
| Type | Algorithms |
| --- |--- |
| Host Key | ssh-ed25519, ecdsa-sha2-nistp256, ecdsa-sha2-nistp384, ecdsa-sha2-nistp521,                  rsa-sha2-512, rsa-sha2-256, ssh-rsa, ssh-dss |
| Key Exchange (KEX) | curve25519-sha256, curve25519-sha256@libssh.org, ecdh-sha2-nistp256,              ecdh-sha2-nistp384, ecdh-sha2-nistp521, diffie-hellman-group-exchange-sha256,              diffie-hellman-group16-sha512, diffie-hellman-group18-sha512, diffie-hellman-group14-sha256,              diffie-hellman-group14-sha1, diffie-hellman-group-exchange-sha1, diffie-hellman-group1-sha1 |
| Cipher | aes128-ctr, aes192-ctr, aes256-ctr, aes128-gcm@openssh.com,              aes256-gcm@openssh.com, aes128-cbc, 3des-ctr, 3des-cbc, blowfish-cbc, aes192-cbc,              aes256-cbc |
| Message Authentication Code (MAC) | hmac-sha2-256-etm@openssh.com, hmac-sha2-512-etm@openssh.com,              hmac-sha1-etm@openssh.com, hmac-sha2-256, hmac-sha2-512, hmac-sha1, hmac-md5, hmac-sha1-96,              hmac-md5-96 |
| Public Key Authentication | rsa-sha2-512, rsa-sha2-256, ssh-rsa |



## Constant Summary

| Constant | Description |
| --- | --- |
| [MAX_GET_FILE_SIZE](#max_get_file_size): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 209715200 | The maximum size for get() methods returning a File is 200 MB. |
| [MAX_GET_STRING_SIZE](#max_get_string_size): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 10485760 | The maximum size for get() methods returning a String is 10 MB. |

## Property Summary

| Property | Description |
| --- | --- |
| [connected](#connected): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Identifies if the SFTP client is currently connected to the SFTP server. |
| [errorMessage](#errormessage): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the error message from the last SFTP action. |
| [identity](#identity): [KeyRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.KeyRef.md) | Gets the identity (private key) used for the connection. |
| [timeout](#timeout): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | Returns the timeout for this client, in milliseconds. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [SFTPClient](#sftpclient)() | Constructor. |

## Method Summary

| Method | Description |
| --- | --- |
| [addKnownHostKey](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md#addknownhostkeystring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Adds a known public host key for the next connection attempt. |
| [cd](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md#cdstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Changes the current directory on the remote server to the given path. |
| [connect](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md#connectstring-number-string-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Connects and logs on to a SFTP server and returns a boolean indicating success or failure. |
| [connect](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md#connectstring-string-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Connects and logs on to a SFTP server and returns a boolean indicating success or failure. |
| [del](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md#delstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Deletes the remote file on the server identified by the path parameter. |
| [disconnect](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md#disconnect)() | The method first logs the current user out from the server and then disconnects from the server. |
| [get](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md#getstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Reads the content of a remote file and returns it as a string using "ISO-8859-1" encoding to read it. |
| [get](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md#getstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Reads the content of a remote file and returns it as a string using the specified encoding. |
| [get](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md#getstring-string-file)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)) | Reads the content of a remote file and creates a local copy in the given file using the passed string encoding to  read the file content and using the system standard encoding "UTF-8" to write the file. |
| [getBinary](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md#getbinarystring-file)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)) | Reads the content of a remote file and creates a local copy in the given file. |
| [getConnected](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md#getconnected)() | Identifies if the SFTP client is currently connected to the SFTP server. |
| [getErrorMessage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md#geterrormessage)() | Returns the error message from the last SFTP action. |
| [getFileInfo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md#getfileinfostring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns a SFTPFileInfo objects containing information about the given file/directory path. |
| [getIdentity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md#getidentity)() | Gets the identity (private key) used for the connection. |
| [getTimeout](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md#gettimeout)() | Returns the timeout for this client, in milliseconds. |
| [list](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md#list)() | Returns a list of SFTPFileInfo objects containing information about the files in the current directory. |
| [list](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md#liststring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns a list of SFTPFileInfo objects containing information about the files in the remote directory defined by  the given path. |
| [mkdir](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md#mkdirstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Creates a directory |
| [put](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md#putstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Puts the specified content to the specified path using "ISO-8859-1" encoding. |
| [put](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md#putstring-string-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Put the given content to a file on the given path on the SFTP server. |
| [putBinary](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md#putbinarystring-file)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)) | Put the content of the given file into a file on the remote SFTP server with the given absolute path. |
| [removeDirectory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md#removedirectorystring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Deletes the remote directory on the server identified by the path parameter. |
| [rename](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md#renamestring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Renames an existing file. |
| [setIdentity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md#setidentitykeyref)([KeyRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.KeyRef.md)) | Sets the identity (private key) to use for the next connection attempt. |
| [setTimeout](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPClient.md#settimeoutnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Sets the timeout for connections made with the SFTP client to the given number of milliseconds. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### MAX_GET_FILE_SIZE

- MAX_GET_FILE_SIZE: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 209715200
  - : The maximum size for get() methods returning a File is 200 MB.


---

### MAX_GET_STRING_SIZE

- MAX_GET_STRING_SIZE: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 10485760
  - : The maximum size for get() methods returning a String is 10 MB.


---

## Property Details

### connected
- connected: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Identifies if the SFTP client is currently connected to the SFTP server.


---

### errorMessage
- errorMessage: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the error message from the last SFTP action.


---

### identity
- identity: [KeyRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.KeyRef.md)
  - : Gets the identity (private key) used for the connection.
      
      
      The key is only associated to this instance of the SFTP client.



---

### timeout
- timeout: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the timeout for this client, in milliseconds.


---

## Constructor Details

### SFTPClient()
- SFTPClient()
  - : Constructor.


---

## Method Details

### addKnownHostKey(String, String)
- addKnownHostKey(type: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), key: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Adds a known public host key for the next connection attempt.
      
      
      This method associates the key to the host used in the subsequent connect method, and must be called prior to connect.
      The key is not persisted, and is only associated to this instance of the SFTP client.
      
      
      Multiple keys may be added, and the validation will succeed if the remote host matches any of them.
      
      
      The default behavior is to persist and trust an unknown host key if there are no known host keys available.
      If addKnownHostKey is later used to trust specific a specific key or keys, then any previously persisted keys
      will be ignored.


    **Parameters:**
    - type - Type of the host key, such as ssh-rsa
    - key - Public host key, in the same format as OpenSSH.


---

### cd(String)
- cd(path: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Changes the current directory on the remote server to the given path.

    **Parameters:**
    - path - the new current directory

    **Returns:**
    - true if the directory change was okay


---

### connect(String, Number, String, String)
- connect(host: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), port: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), user: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), password: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Connects and logs on to a SFTP server and returns a boolean indicating success or failure.

    **Parameters:**
    - host - Name of the SFTP sever
    - port - Port for SFTP server
    - user - Username for the login
    - password - Password for the login

    **Returns:**
    - true when connection is successful, false otherwise.


---

### connect(String, String, String)
- connect(host: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), user: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), password: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Connects and logs on to a SFTP server and returns a boolean indicating success or failure.

    **Parameters:**
    - host - Name of the SFTP sever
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
  - : Reads the content of a remote file and returns it as a string using "ISO-8859-1" encoding to read it. Files with
      at most MAX\_GET\_STRING\_SIZE bytes are read.


    **Parameters:**
    - path - remote path of the file to be read.

    **Returns:**
    - the contents of the file or null if an error occurred while reading the file.


---

### get(String, String)
- get(path: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), encoding: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Reads the content of a remote file and returns it as a string using the specified encoding. Files with at most
      MAX\_GET\_STRING\_SIZE bytes are read.


    **Parameters:**
    - path - the remote path of the file to be read.
    - encoding - the encoding to use.

    **Returns:**
    - the contents of the file or null if an error occurred while reading the file.


---

### get(String, String, File)
- get(path: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), encoding: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), file: [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Reads the content of a remote file and creates a local copy in the given file using the passed string encoding to
      read the file content and using the system standard encoding "UTF-8" to write the file. Copies at most
      MAX\_GET\_FILE\_SIZE bytes.


    **Parameters:**
    - path - the remote path of the file to be read.
    - encoding - the encoding to use.
    - file - the local file name

    **Returns:**
    - true if complete remote file is fetched and copied into local file. false, otherwise.


---

### getBinary(String, File)
- getBinary(path: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), file: [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Reads the content of a remote file and creates a local copy in the given file. Copies at most MAX\_GET\_FILE\_SIZE
      bytes. The SFTP transfer is done in binary mode.


    **Parameters:**
    - path - the remote path of the file to be read.
    - file - the local file name

    **Returns:**
    - true if complete remote file is fetched and copied into local file. false otherwise


---

### getConnected()
- getConnected(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if the SFTP client is currently connected to the SFTP server.

    **Returns:**
    - true if the client is currently connected.


---

### getErrorMessage()
- getErrorMessage(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the error message from the last SFTP action.

    **Returns:**
    - the error message from the last SFTP action


---

### getFileInfo(String)
- getFileInfo(path: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [SFTPFileInfo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.net.SFTPFileInfo.md)
  - : Returns a SFTPFileInfo objects containing information about the given file/directory path.

    **Parameters:**
    - path - the remote path from which the file info should be listed.

    **Returns:**
    - the remote file information or `null` if not present.


---

### getIdentity()
- getIdentity(): [KeyRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.KeyRef.md)
  - : Gets the identity (private key) used for the connection.
      
      
      The key is only associated to this instance of the SFTP client.


    **Returns:**
    - Reference to the private key, or null if not configured


---

### getTimeout()
- getTimeout(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the timeout for this client, in milliseconds.

    **Returns:**
    - the timeout in milliseconds


---

### list()
- list(): [SFTPFileInfo\[\]](dw.net.SFTPFileInfo.md)
  - : Returns a list of SFTPFileInfo objects containing information about the files in the current directory.

    **Returns:**
    - list of objects with remote file information or `null` if not present.


---

### list(String)
- list(path: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [SFTPFileInfo\[\]](dw.net.SFTPFileInfo.md)
  - : Returns a list of SFTPFileInfo objects containing information about the files in the remote directory defined by
      the given path.


    **Parameters:**
    - path - the remote path from which the file info should be listed.

    **Returns:**
    - list of objects with remote file information or `null` if not present.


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
  - : Puts the specified content to the specified path using "ISO-8859-1" encoding. If the content of a local file is
      to be uploaded, please use method putBinary(String,File) instead.
      
      
      NOTE: If the remote file already exists, it is overwritten.


    **Parameters:**
    - path - the path on the remote SFTP server, where the file will be stored.
    - content - the content to put.

    **Returns:**
    - true or false indicating success or failure.


---

### put(String, String, String)
- put(path: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), content: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), encoding: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Put the given content to a file on the given path on the SFTP server. The transformation from String into binary
      data is done via the encoding provided with the method call. If the content of a local file is to be uploaded,
      please use method putBinary(String,File) instead.
      
      
      NOTE: If the remote file already exists, it is overwritten.


    **Parameters:**
    - path - the path on the remote SFTP server, where the file will be stored.
    - content - the content to put.
    - encoding - the encoding to use.

    **Returns:**
    - true or false indicating success or failure.


---

### putBinary(String, File)
- putBinary(path: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), file: [File](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.File.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Put the content of the given file into a file on the remote SFTP server with the given absolute path. NOTE: If
      the remote file already exists, it is overwritten.


    **Parameters:**
    - path - the path on the remote SFTP server where the file will be stored.
    - file - the file on the local system, which content is send to the remote SFTP server.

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

### setIdentity(KeyRef)
- setIdentity(keyRef: [KeyRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.crypto.KeyRef.md)): void
  - : Sets the identity (private key) to use for the next connection attempt.
      
      
      The key is only associated to this instance of the SFTP client.


    **Parameters:**
    - keyRef - Reference to the private key


---

### setTimeout(Number)
- setTimeout(timeoutMillis: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets the timeout for connections made with the SFTP client to the given number of milliseconds. If the given
      timeout is less than or equal to zero, the timeout is set to the same value as the script context timeout but
      will only be set to a maximum of 30 seconds.
      
      
      The maximum and default timeout depend on the script context timeout. The maximum timeout is set to a maximum of
      2 minutes. The default timeout for a new client is set to a maximum of 30 seconds.
      
      
      This method can be called at any time, and will affect the next connection made with this client. It is not
      possible to set the timeout for an open connection.


    **Parameters:**
    - timeoutMillis - timeout, in milliseconds, up to a maximum of 2 minutes.


---


