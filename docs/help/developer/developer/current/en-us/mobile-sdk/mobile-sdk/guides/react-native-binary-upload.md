---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7425be745b044a07a7299eda39a9d66e33dfc666017f733e25d03804880f1adf
title: Upload Binary Content
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/react-native-binary-upload.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/react-native-binary-upload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59f22ae3829ff7b16c0b3311587a5ec05fc70cf000d1426e5e30ed9b8040dd3a
products:
  - Mobile App
---
# Upload Binary Content

You can upload binary content to any `force.com` endpoint that supports the binary upload feature.

The `sendRequest()` method in `react.force.net.js` has a new optional parameter named `fileParams`.

```javascript
function sendRequest(endPoint, path, successCB, errorCB, method, payload, headerParams, fileParams, returnBinary, doesNotRequireAuthentication)
```

This parameter expects the following form:

```javascript
{
    <fileParamNameInPost>: // value depends on the endpoint
    {
        fileMimeType:<SOMEMIMETYPE>,
        fileUrl:<FILEURL>, // url to file to upload
        fileName:<FILENAMEFORPOST>
    }
}

```

For example:

```javascript
{
    fileUpload:
    {
        fileMimeType:'image/jpeg',
        fileUrl:localPhotoUrl,
        fileName:'pic.jpg'
    }
}
```

## Example

The following examples show how to use `sendRequest()` with `fileParams` to upload a binary file, such as a user profile photo.

### JavaScript

```javascript
uploadPhoto(localPhotoUrl) {
    forceClient.sendRequest('/services/data',
        '/v66.0/connect/user-profiles/' + this.state.userId + '/photo',
        (response) => {
            console.log('Photo uploaded successfully');
        },
        (error) => {
            console.log('Failed to upload user photo:' + error);
        },
        'POST',
        {},
        {'X-Connect-Bearer-Urls': 'true'},
        {fileUpload:
            {
                fileUrl: localPhotoUrl,
                fileMimeType: 'image/jpeg',
                fileName: 'pic.jpg'
            }
        }
    );
},
```

### TypeScript

```typescript
import { forceClient } from "react.force.net";

interface FileParams {
  [key: string]: {
    fileMimeType: string;
    fileUrl: string;
    fileName: string;
  };
}

function uploadPhoto(userId: string, localPhotoUrl: string): void {
  const fileParams: FileParams = {
    fileUpload: {
      fileUrl: localPhotoUrl,
      fileMimeType: "image/jpeg",
      fileName: "pic.jpg",
    },
  };

  forceClient.sendRequest(
    "/services/data",
    `/v66.0/connect/user-profiles/${userId}/photo`,
    (response: unknown) => {
      console.log("Photo uploaded successfully");
    },
    (error: unknown) => {
      console.log("Failed to upload user photo: " + error);
    },
    "POST",
    {},
    { "X-Connect-Bearer-Urls": "true" },
    fileParams,
  );
}
```
