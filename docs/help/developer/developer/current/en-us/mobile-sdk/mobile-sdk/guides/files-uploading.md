---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20eee869093b14b5c241207dbdee6818d38bcde4dce02a8aec0818c8c70e9320
title: Uploading Files
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/files-uploading.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/files-uploading.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 035c54556c1f8914069951271420a581da3182c21f83ca36d2395decc3c43888
products:
  - Mobile App
---
# Uploading Files

Native mobile platforms support a method for uploading a file. You provide a path to the local file to be uploaded, the name or title of the file, and a description. If you know the MIME type, you can specify that as well. The upload method returns a platform-specific request object that can upload the file to the server. When you send this request to the server, the server creates a file with version set to 1.

Use the following methods for the given app type:

### Android Native

#### Upload Method

```nolang
FileRequests.uploadFile()
```

#### Signature

```
public static RestRequest
uploadFile(
File theFile,
String name,
String description,
String mimeType)
throws UnsupportedEncodingException
```

### iOS Native

#### Upload Method

```nolang
- requestForUploadFile:
name:description:mimeType:
```

#### Signature

```
- (SFRestRequest *)
requestForUploadFile:(NSData *)data
name:(NSString *)name
description:(NSString *)description
mimeType:(NSString *)mimeType
```


