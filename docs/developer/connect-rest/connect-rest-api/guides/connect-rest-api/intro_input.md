---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ba44617914dfcce774835a29f702c8ad940d47ea2bcf0c9af434cc85f4bf539
title: Inputs and Binary File Upload Examples
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/intro_input.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ac0f0c28be07958395c7fa1a43efb7291f8b97445163d384a2a7e4e92bcfabb
products:
  - Salesforce Platform
---

# Inputs and Binary File Upload Examples

Make HTTP POST, PATCH, and PUT requests using inputs and learn more about uploading binary files.

## Using POST, PATCH, or PUT for Input

When you make a request using the HTTP POST, PATCH, and PUT methods, you can use request parameters or a request body. The request body can contain JSON or XML. If you pass resource-specific request parameters and a request body, the request parameters are ignored. Request parameters that aren’t specific to a resource, such as parameters in a bearer token URL and the `_HttpMethod` parameter, are processed along with the request body. Use bearer token parameters as they are. Don’t add or remove parameters.

To submit a request using request parameters, use a `Content-Type` header field with the value `application/x-www-form-urlencoded`.

To submit a request using a request body, use one of these values in a `Content-Type` header field and in an `Accept` header field.

- `application/json`
- `application/xml`

## Uploading Binary Files

To upload a binary file up to 2 GB (including headers), up to 75 MB for an external repository, or up to 512 MB for bulk conversations, send it as a body part in a multipart/form-data request. You can send the text of a comment (but not a post) as a JSON or XML rich input body part in the same multipart/form-data request. Alternately, you can choose to send that information in request parameters. If you pass both a rich input request body and request parameters, the request parameters are ignored.

To upload multiple binary files in the same call, see [Batch Resource](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core#tag/Batch-Resources).

**important:** In version 36.0 and later, you can’t create a feed post and upload a binary file in the same request. [Upload files to Salesforce](#upload-a-file-to-the-files-home) first, and then use the file IDs to attach one or more files to a feed post.

To create a multipart/form-data request, in the head of the request, set the `Content-Type` HTTP header to `multipart/form-data`.

For information about HTTP headers, see [W3C Form content types](http://www.w3.org/TR/html401/interact/forms.html#h-17.13.4.2), and [RFC 2388](http://tools.ietf.org/html/rfc2388), which defines the multipart/form-data internet media type.

This table describes the HTTP headers and parameters required in the rich input body part of a multipart/form-data request.

| HTTP Headers for Rich Input Body Part | Header Value and Parameters       | Description                                                                                            |
| ------------------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `Content-Disposition`                 | `form-data; name="json"`          | The request body for a post or comment. For JSON, the value of `name` use `"json"`.                    |
| `Content-Disposition`                 | `form-data; name="xml"`           | The request body for a post or comment. For XML, the value of `name` use `"xml"`.                      |
| `Content-Type`                        | `application/json; charset=UTF-8` | The data format and character set of the request body. For JSON, the value must be `application/json`. |
| `Content-Type`                        | `application/xml; charset=UTF-8`  | The data format and character set of the request body. For XML, the value must be `application/xml`.   |

**tip:** Web browsers are typically incapable of making multipart requests when the non-binary parts, such as rich input bodies, have their own `Content-Type`. To work around this issue, specify a certain `Content-Disposition` `name` and Salesforce can read the `Content-Type` of the rich input part. (You don’t have to specify a `Content-Type` for the rich input body.)

This table describes the HTTP headers and parameters required in the rich input body part of a multipart/form-data request from a web browser.

| HTTP Headers for Rich Input Body Part from Web Browser | Header Value and Parameters                         | Description                                                                                                           |
| ------------------------------------------------------ | --------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `Content-Disposition`                                  | `form-data; name="feedElement"`                     | To post a feed element with a binary file (in version 35.0 and earlier), the value of `name` must be `"feedElement"`. |
| `Content-Disposition`                                  | `form-data; name="comment"`                         | To post a comment with a binary file, the value of `name` must be `"comment"`.                                        |
| `Content-Disposition`                                  | `form-data; name="photo"`                           | To upload an employee, user, or group photo, the value of `name` must be `"photo"`.                                   |
| `Content-Disposition`                                  | `form-data; name="file"`                            | To upload a file to the Files home or an external repository, the value of `name` must be `"file"`.                   |
| `Content-Disposition`                                  | `form-data; name="folderItem"`                      | To upload a file to a folder, the value of `name` must be `"folderItem"`.                                             |
| `Content-Disposition`                                  | `form-data; name="ManagedContentInputParam"`        | To upload a piece of managed content, the value of `name` must be `"ManagedContentInputParam"`.                       |
| `Content-Disposition`                                  | `form-data; name="ManagedContentVariantInputParam"` | To update a managed content variant, the value of `name` must be `"ManagedContentVariantInputParam"`.                 |

This table describes the HTTP headers and parameters required in the binary upload body part of a multipart/form-data request.

| HTTP Headers for Binary Upload Body Part | Header Value and Parameters                                  | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ---------------------------------------- | ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Content-Disposition`                    | `form-data; name="feedElementFileUpload"; filename={string}` | To [post a feed element with a binary file](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_input.md#post-a-feed-element-with-a-binary-file-version-350-and-earlier) (in version 35.0 and earlier), the value of `name` must be `"feedElementFileUpload"`.                                                                                                                                                                                                                                                                         |
| `Content-Disposition`                    | `form-data; name="feedElementFileUpload"; filename={string}` | To [post a comment with a binary file](#post-a-comment-with-a-binary-file), the value of `name` must be `"feedElementFileUpload"`.                                                                                                                                                                                                                                                                                                                                                       |
| `Content-Disposition`                    | `form-data; name="fileUpload" filename={string}`             | To [upload a user or group photo](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_input.md#upload-and-crop-a-user-photo), the value of `name` must be `"fileUpload"`.                                                                                                                                                                                                                                                                                                                                                              |
| `Content-Disposition`                    | `form-data; name="fileData" filename={string}`               | To [upload a file to the Files home](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_input.md#upload-a-file-to-the-files-home) or to [upload a file to an external repository](#upload-a-file-to-an-external-repository), the value of `name` must be `"fileData"`.<ul><li>**Note:** Specify a `filename` parameter and value. However, Salesforce uses the value of the `title` property of the File Input or the metadata of the Files Connect Item Input as the file name, not the value of the `filename` parameter.</li></ul> |
| `Content-Disposition`                    | `form-data; name="audioFileData" filename={string}`          | To [upload an audio file](#upload-an-audio-file), the value of `name` must be `"audioFileData"`. If you specify this value, don’t specify `recordingURL` or `name` or the request will fail.                                                                                                                                                                                                                                                                                             |
| `Content-Disposition`                    | `form-data; name="contentData" filename={string}`            | To [upload a piece of managed content](#upload-a-piece-of-managed-content) or [update a managed content variant](#update-a-managed-content-variant), the value of `name` must be `"contentData"`.                                                                                                                                                                                                                                                                                        |
| `Content-Disposition`                    | `form-data; name="file" filename={string}`                   | To [create a translation workbench import job](#create-a-translation-workbench-import-job), the value of `name` must be `"file"`.                                                                                                                                                                                                                                                                                                                                                        |
| `Content-Type`                           | `application/octet-stream; charset=ISO-8859-1`               | The media type and character set of the binary file.                                                                                                                                                                                                                                                                                                                                                                                                                                     |

**note:** Spacing and carriage returns and line feeds (CRLF) are important. For example, this line requires spaces: `Content-Disposition: form-data; name="feedItemFileUpload"; title="2012_q1_review.ppt"`. If you used CRLF instead of spaces, you would receive an error.

## Post a feed element with a binary file (version 35.0 and earlier)

This example uses the [`/chatter/feed-elements`](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter-feeds#tag/Feed-Elements-Resources) resource to post a new feed item (which is a type of feed element), upload a binary file, and attach it to the new feed item. This example uses cURL.

```
curl -H "X-PrettyPrint: 1" -F 'json={ "body":{ "messageSegments":[ { "type":"Text", "text":"Please accept this receipt." } ] },
"capabilities":{ "content":{ "description":"Receipt for expenses", "title":"receipt.pdf" } }, "feedElementType":"FeedItem", "subjectId":"005RR000000DmOb" };
type=application/json' -F "feedElementFileUpload=@receipt.pdf;type=application/octet-stream"
 -X POST https://{instanceName}/services/data/v35.0/chatter/feed-elements
-H 'Authorization: OAuth 00DRR0000000N0g!...' --insecure

```

Here is the same example in a different format so you can see the request body parts.

```
POST /services/data/v35.0/chatter/feed-elements HTTP/1.1
Authorization: OAuth 00DRR0000000N0g!...
User-Agent: Jakarta Commons-HttpClient/3.0.1
Host: {instanceName}
Content-Length: 845
Content-Type: multipart/form-data; boundary=a7V4kRcFA8E79pivMuV2tukQ85cmNKeoEgJgq
Accept: application/json

--a7V4kRcFA8E79pivMuV2tukQ85cmNKeoEgJgq
Content-Disposition: form-data; name="json"
Content-Type: application/json; charset=UTF-8

{
   "body":{
      "messageSegments":[
         {
            "type":"Text",
            "text":"Please accept this receipt."
         }
      ]
   },
   "capabilities":{
      "content":{
         "description":"Receipt for expenses",
         "title":"receipt.pdf"
      }
   },
   "feedElementType":"FeedItem",
   "subjectId":"005RR000000DmOb"
}

--a7V4kRcFA8E79pivMuV2tukQ85cmNKeoEgJgq
Content-Disposition: form-data; name="feedElementFileUpload"; filename="receipt.pdf"
Content-Type: application/octet-stream; charset=ISO-8859-1

...contents of receipt.pdf...

--a7V4kRcFA8E79pivMuV2tukQ85cmNKeoEgJgq--

```

## Post a Batch of Feed Elements

This example applies to version 35.0 and earlier.

This example uses the [`/chatter/feed-elements/batch`](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter-feeds#tag/Feed-Elements-Resources) resource to post a batch of feed elements, upload two binary files, and attach them to the feed elements in the batch. Include the information about the binary parts in the request body. This example uses cURL.

```
curl -H "X-PrettyPrint: 1" -F 'json={"inputs":[{"binaryPartNames":["bin1"], "richInput":{"subjectId":"me","body":{
"messageSegments":[{"type":"Text","text":"Please accept this receipt"}]},"capabilities": {"content" : {"description": "Receipt for expenses", "title":"receipt.pdf"}},"feedElementType":"FeedItem"}},
{"binaryPartNames":["bin2"],"richInput":{"subjectId":"me","body":{"messageSegments":[{"type":"Text","text":"Post Number 2"}]},
"capabilities": {"content" : {"description": "Receipt for expenses", "title":"receipt2.pdf"}},"feedElementType":"FeedItem"}}]};type=application/json'
-F "bin1=@/Users/jsmith/Desktop/receipt.pdf;type=application/octet-stream" -F "bin2=@/Users/jsmith/Desktop/receipt2.pdf;type=application/octet-stream"
-X POST https://{instanceName}/services/data/v35.0/chatter/feed-elements/batch
-H 'Authorization: OAuth 00DD00000007HoR44QATPNzhzYEJBfU' --insecure
```

Here is the same example formatted to show the request body parts.

```
POST /services/data/v35.0/chatter/feed-elements/batch HTTP/1.1
Authorization: OAuth 00DRR0000000N0g!...
User-Agent: Jakarta Commons-HttpClient/3.0.1
Host: {instanceName}
Content-Length: 845
Content-Type: multipart/form-data; boundary=a7V4kRcFA8E79pivMuV2tukQ85cmNKeoEgJgq
Accept: application/json

--a7V4kRcFA8E79pivMuV2tukQ85cmNKeoEgJgq
Content-Disposition: form-data; name="json"
Content-Type: application/json; charset=UTF-8

{
  "inputs": [
    {
      "binaryPartNames": [
        "bin1"
      ],
      "richInput": {
        "subjectId": "me",
        "body": {
          "messageSegments": [
            {
              "type": "Text",
              "text": "Please accept this receipt"
            }
          ]
        },
        "capabilities": {
          "content": {
            "description": "Receipt for expenses",
            "title": "receipt.pdf"
          }
        },
        "feedElementType": "FeedItem"
      }
    },
    {
      "binaryPartNames": [
        "bin2"
      ],
      "richInput": {
        "subjectId": "me",
        "body": {
          "messageSegments": [
            {
              "type": "Text",
              "text": "Post Number 2"
            }
          ]
        },
        "capabilities": {
          "content": {
            "description": "Receipt for expenses",
            "title": "receipt2.pdf"
          }
        },
        "feedElementType": "FeedItem"
      }
    }
  ]
}

--a7V4kRcFA8E79pivMuV2tukQ85cmNKeoEgJgq
Content-Disposition: form-data; name="bin1"; filename="receipt.pdf"
Content-Type: application/octet-stream; charset=ISO-8859-1

...contents of receipt.pdf...


--a7V4kRcFA8E79pivMuV2tukQ85cmNKeoEgJgq
Content-Disposition: form-data; name="bin2"; filename="receipt2.pdf"
Content-Type: application/octet-stream; charset=ISO-8859-1

...contents of receipt2.pdf...

--a7V4kRcFA8E79pivMuV2tukQ85cmNKeoEgJgq--

```

**note:** The binary part names in the `binaryPartNames` properties must match the binary part names in the `name` properties of the binary request parts.

## Post a comment with a binary file

This example uses the [`/chatter/feed-elements/{feedElementId}/capabilities/comments/items`](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter-feeds#tag/Feed-Elements-Resources) resource to post a comment to a feed item and upload a binary attachment using cURL.

```
curl -H "X-PrettyPrint: 1" -F 'json={ "body":{ "messageSegments":[ { "type":"Text", "text":"Here's another receipt." } ] }, "capabilities":{ "content":{ "title":"receipt2" } } };
type=application/json' -F "feedElementFileUpload=@receipt2.txt;type=application/octet-stream"
-X POST https://{instanceName}/services/data/v69.0/chatter/feed-elements/0D5RR0000004Grx/capabilities/comments/items
-H 'Authorization: OAuth 00DRR0000000N0g!ARoAQB...' --insecure
```

Here is the sample example formatted to see the request body parts.

```
POST /services/data/v69.0/chatter/feed-elements/0D5RR0000004Grx/capabilities/comments/items  HTTP/1.1
Authorization: OAuth 00DD0000000Jhd2!AQIAQC.lh4qTQcBhOPm4TZom5IaOOZLVPVK4wI_rPYJvmE8r2VW8XA.
OZ7S29JEM_7Ctq1lst2dzoV.owisJc0KacUbDxyae
Accept: application/json
User-Agent: Jakarta Commons-HttpClient/3.0.1
Host: {instanceName}
Content-Length: 978
Content-Type: multipart/form-data; boundary=F9jBDELnfBLAVmLNbnLIYibT5Icp0h3VJ7mkI

--F9jBDELnfBLAVmLNbnLIYibT5Icp0h3VJ7mkI
Content-Disposition: form-data; name="json"
Content-Type: application/json; charset=UTF-8

{
   "body":{
      "messageSegments":[
         {
            "type":"Text",
            "text":"Here's another receipt."
         }
      ]
   },
   "capabilities":{
      "content":{
         "title":"receipt2"
      }
   }
}

--F9jBDELnfBLAVmLNbnLIYibT5Icp0h3VJ7mkI
Content-Disposition: form-data; name="feedElementFileUpload"; filename="receipt2.txt"
Content-Type: application/octet-stream; charset=ISO-8859-1

...contents of receipt2.txt...

--F9jBDELnfBLAVmLNbnLIYibT5Icp0h3VJ7mkI--

```

## Post multiple comments with binary files

This example is a generic batch request to [`/connect/batch`](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core#tag/Batch-Resources) that contains two subrequests. Each subrequest comments on a feed item and uploads a binary file to the comment.

Include the request body of each subrequest in the `richInput` properties.

Also include information about the binary parts in the `binaryPartName` and `binaryPartNameAlias` properties.

Here is the cURL example.

```
curl -H "X-PrettyPrint: 1" -F 'json={ "haltOnError":true, "batchRequests":[ { "url":"/v33.0/chatter/feed-elements/0D5D0000000YG0N/capabilities/comments/items",
"method":"Post", "binaryPartName":"binaryPart1", "binaryPartNameAlias":"feedElementFileUpload", "richInput":{ "body":{ "messageSegments":[ { "type":"Text", "text":"Check out this file, it may help." } ] },
 "capabilities":{ "content":{ "title":"Presentation1.txt" } } } }, { "url":"/v33.0/chatter/feed-elements/0D5D0000000YG0M/capabilities/comments/items",
"method":"Post", "binaryPartName":"binaryPart2", "binaryPartNameAlias":"feedElementFileUpload", "richInput":{ "body":{ "messageSegments":[ { "type":"Text", "text":"Check out this file, it may help." } ] },
 "capabilities":{ "content":{ "title":"Presentation2.txt" } } } } ] };type=application/json' -F "binaryPart1=@/Users/jbleyle/Desktop/Presentation1.txt;type=application/octet-stream"
-F "binaryPart2=@/Users/jbleyle/Desktop/Presentation2.txt;type=application/octet-stream"
-X POST https://{instanceName}/services/data/v69.0/connect/batch
-H 'Authorization: OAuth 00DD00000007HoR!...' --insecure
```

Here is the multipart/form-data request body.

```

https://{instanceName}/services/data/v69.0/connect/batch

Authorization: OAuth 00DD0000000Jhd2!...
Accept: application/json
Host: {instanceName}
Content-Type: multipart/form-data; boundary=123123

--123123
Content-Disposition: form-data; name="json"
Content-Type: application/json

{
   "haltOnError":true,
   "batchRequests":[
      {
         "url":"/v69.0/chatter/feed-elements/0D5D0000000YG0D/capabilities/comments/items",
         "method":"Post",
         "binaryPartName":"binaryPart1",
         "binaryPartNameAlias":"feedElementFileUpload",
         "richInput":{
            "body":{
               "messageSegments":[
                  {
                     "type":"Text",
                     "text":"Check out this file, it may help."
                  }
               ]
            },
            "capabilities":{
               "content":{
                  "title":"Presentation1.txt"
               }
            }
         }
      },
      {
         "url":"/v69.0/chatter/feed-elements/0D5D0000000YG0H/capabilities/comments/items",
         "method":"Post",
         "binaryPartName":"binaryPart2",
         "binaryPartNameAlias":"feedElementFileUpload",
         "richInput":{
            "body":{
               "messageSegments":[
                  {
                     "type":"Text",
                     "text":"Check out this file, it may help."
                  }
               ]
            },
            "capabilities":{
               "content":{
                  "title":"Presentation2.txt"
               }
            }
         }
      }
   ]
}


--123123
Content-Disposition: form-data; name="binaryPart1"; filename="Presentation1.txt"
Content-Type: application/octet-stream; charset=ISO-8859-1
Content-Transfer-Encoding: binary

This is the content of file 1
--123123
Content-Disposition: form-data; name="binaryPart2"; filename="Presentation2.txt"
Content-Type: application/octet-stream; charset=ISO-8859-1
Content-Transfer-Encoding: binary

This is the content of file 2
--123123--

```

## Upload and crop a user photo

This example uses the `/connect/user-profiles/{userId}/photo` resource to upload a user profile photo and crop it using cURL.

```
curl -H "X-PrettyPrint: 1" -F 'json={"cropX": "0", "cropY": "0", "cropSize": "200"};type=application/json'
 -F "fileUpload=@myPhoto.jpg;type=application/octet-stream"
-X POST https://{instanceName}/services/data/v69.0/connect/user-profiles/me/photo
 -H 'Authorization: OAuth 00DRR0000000N0g!ARoAQFRi_gBqZhajAX22MNuLrrE2Xk...'
 --insecure
```

Here is the same example formatted to see the request body parts.

```
POST /services/data/v69.0/connect/user-profiles/me/photo HTTP/1.1
Authorization: OAuth 00DD0000000Jhd2!AQIAQC.lh4qTQcBhOPm4TZom5IaOOZLVPVK4wI_rPYJvmE8r2VW8XA.
OZ7S29JEM_7Ctq1lst2dzoV.owisJc0KacUbDxyae
User-Agent: Jakarta Commons-HttpClient/3.0.1
Host: {instanceName}
Content-Length: 543
Content-Type: multipart/form-data; boundary=a7V4kRcFA8E79pivMuV2tukQ85cmNKeoEgJgq
Accept: application/json

--a7V4kRcFA8E79pivMuV2tukQ85cmNKeoEgJgq
Content-Type: application/json; charset=UTF-8
Content-Disposition: form-data; name="json"

{
   "cropX" : "0",
   "cropY" : "0",
   "cropSize" : "200"
}

--a7V4kRcFA8E79pivMuV2tukQ85cmNKeoEgJgq
Content-Disposition: form-data; name="fileUpload"; filename="myPhoto.jpg"
Content-Type: application/octet-stream; charset=ISO-8859-1

...contents of myPhoto.jpg...

--a7V4kRcFA8E79pivMuV2tukQ85cmNKeoEgJgq--
```

## Upload a file to the Files home

This example uses the [`/connect/files/users/{userId}`](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-files#tag/User-Files-Resources) resource to upload a file to the Files home using cURL.

```
curl -H "X-PrettyPrint: 1" -F 'json={"title":"BoatPrices"};type=application/json'
-F "fileData=@BoatPrices.pdf;type=application/octet-stream"
-X POST https://{instanceName}/services/data/v69.0/connect/files/users/me
-H 'Authorization: OAuth 00DRR0000000N0g!...' --insecure
```

Here is the same example formatted to see the request body parts.

```
POST /services/data/v69.0/connect/files/users/me

Authorization: OAuth 00DD0000000Jhd2!AQIAQC.lh4qTQcBhOPm4TZom5IaOOZLVPVK4wI_rPYJvmE8r2VW8XA.
OZ7S29JEM_7Ctq1lst2dzoV.owisJc0KacUbDxyae
User-Agent: Jakarta Commons-HttpClient/3.0.1
Host: {instanceName}
Content-Length: 489
Content-Type: multipart/form-data; boundary=a7V4kRcFA8E79pivMuV2tukQ85cmNKeoEgJgq
Accept: application/json

--a7V4kRcFA8E79pivMuV2tukQ85cmNKeoEgJgq
Content-Type: application/json; charset=UTF-8
Content-Disposition: form-data; name="json"

{
   "title":"BoatPrices"
}

--a7V4kRcFA8E79pivMuV2tukQ85cmNKeoEgJgq
Content-Disposition: form-data; name="fileData"; filename="BoatPrices.txt"
Content-Type: application/octet-stream; charset=ISO-8859-1

...contents of BoatPrices.txt...

--a7V4kRcFA8E79pivMuV2tukQ85cmNKeoEgJgq--
```

## Upload a file to an external repository

This example uses the [`/connect/content-hub/repositories/{repositoryId}/folders/{repositoryFolderId}/items`](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-files#tag/Files-Connect-Repository-Resources) resource to upload a file to an external repository using cURL.

```
curl -H "X-PrettyPrint: 1" -F 'json={"itemTypeId" : "L3NpdGVzL0FDRVRfRklMRUNPTk5FQ1RfSU5U:5f33e0f4-b33c-4127-b9e4-dd5a73dd2f1b:0c847e7c-d4a2-4136-bfda-c468fae2d087:0x0101","fields" : [{"name" : "name","value" : "Content Hub Simple Create Specs"},
{"name" : "description","value" : "Document explaining the various connect api endpoints required for simple create"}]};type=application/json'
-F "fileData=@BoatPrices.pdf;type=application/text/plain"
-X POST https://{instanceName}/services/data/v69.0/connect/content-hub/repositories/
0XCxx000000002CGAQ/folders/folder:0Bz0nXuFg43SiflFNdFNIaUJrY2hQaHVIVHMxYVpHd2ZHeXphTW83TElzcE84RUJ2Q3Q4Rm8/
items
-H 'Authorization: OAuth 00DRR0000000N0g!...' --insecure
```

Here is the same example formatted to see the request body parts.

```
POST /services/data/v69.0/connect/content-hub/repositories/0XCxx000000002CGAQ/
folders/folder:0Bz0nXuFg43SiflFNdFNIaUJrY2hQaHVIVHMxYVpHd2ZHeXphTW83TElzcE84RUJ2Q3Q4Rm8/items

Authorization: OAuth 00DD0000000Jhd2!AQIAQC.lh4qTQcBhOPm4TZom5IaOOZLVPVK4wI_rPYJvmE8r2VW8XA.
OZ7S29JEM_7Ctq1lst2dzoV.owisJc0KacUbDxyae
User-Agent: Jakarta Commons-HttpClient/3.0.1
Host: {instanceName}
Content-Length: 489
Content-Type: multipart/form-data; boundary=a7V4kRcFA8E79pivMuV2tukQ85cmNKeoEgJgq
Accept: application/json

--a7V4kRcFA8E79pivMuV2tukQ85cmNKeoEgJgq
Content-Type: application/json
Content-Disposition: form-data; name="json"

{
   "itemTypeId" : "L3NpdGVzL0FDRVRfRklMRUNPTk5FQ1RfSU5U:5f33e0f4-b33c-4127-b9e4-dd5a73dd2f1b:0c847e7c-d4a2-4136-bfda-c468fae2d087:0x0101",
   "fields" : [
   {
      "name" : "name",
      "value" : "Items Sharepoint 012.png"
   },
   {
      "name" : "description",
      "value" : "This is a test file"
   }]
}

--a7V4kRcFA8E79pivMuV2tukQ85cmNKeoEgJgq
Content-Disposition: form-data; name="fileData"; filename="items_Sharepoint_012.png"
Content-Type: image/png

...PNG...

--a7V4kRcFA8E79pivMuV2tukQ85cmNKeoEgJgq--
```

## Upload an audio file

This example uses the [`/voicecalls/{voiceCallId}/audio_upload`](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core#tag/Call-Coaching-Resources) resource to upload an audio file using cURL.

```
 curl --location --request POST 'https://{instanceName}/services/data/v69.0/voicecalls/0LQB00000001BqU/audio_upload' \
--header 'Authorization: Bearer 00DR0000000H1C0!ARYAQA2lbJjcFU6PMnH.cFInsqFQvFkqDlnzQTUEUgjPJ6_gVHo7ZdGCFnFTYt3AWuKLFz2ahVdsd1pS9ENozHfrONLI_EQa' \
--form 'audioFileData=@/Users/v.dodeja/Desktop/recordingservlet.mp3'
```

## Upload an audio file from a third-party vendor

This example uses the [`/voicecalls/{voiceCallId}/audio_upload`](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core#tag/Call-Coaching-Resources) resource to upload an audio file using cURL.

```
 curl --location --request POST 'https://{instanceName}/services/data/v69.0/voicecalls/0LQB00000001BqU/audio_upload' \
--header 'Authorization: Bearer 00DR0000000H1C0!ARYAQA2lbJjcFU6PMnH.cFInsqFQvFkqDlnzQTUEUgjPJ6_gVHo7ZdGCFnFTYt3AWuKLFz2ahVdsd1pS9ENozHfrONLI_EQa' \
--form 'recordingURL=@/restapi/v1.0/account/401452676008/recording/401786818008/content' 'name=@namedCredential'
```

## Upload a piece of managed content

This example uses the [`/connect/cms/contents`](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-cms#tag/Enhanced-CMS-Workspaces-Resources) resource to upload a piece of managed content. This resource is available only for enhanced CMS workspaces.

```
POST /connect/cms/contents/
Content-Type: multipart/form-data; boundary=FILE

--FILE
Content-Disposition: form-data; name="ManagedContentInputParam";
Content-Type: application/json; charset=UTF-8

{
"contentSpaceOrFolderId":"0Zuxx00000003M5CAI",
"title":"title",
"contentType":"sfdc_cms__image",
"urlName":"testUrl",
"contentBody" : {
		"sfdc_cms:media": {
			"source": {
				"type": "file"			}
}
}

--FILE
Content-Disposition: form-data; name="contentData"; fileName="Image.jpg"
Content-Type: application/octet-stream; charset=ISO-8859-1

<Binary File Data>

\n
--FILE--

```

## Update a managed content variant

This example uses the [`/connect/cms/contents/variants/{variantId}`](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-cms#tag/Enhanced-CMS-Workspaces-Resources) resource to update a managed content variant. This resource is available only for enhanced CMS workspaces.

```
PUT /connect/cms/contents/variants/9Psxx00000004WsCAI
Content-Type: multipart/form-data; boundary=FILE

--FILE
Content-Disposition: form-data; name="ManagedContentVariantInputParam";
Content-Type: application/json; charset=UTF-8

{
"title":"title",
"urlName":"testUrl",
"contentBody" : {
		"sfdc_cms:media": {
			"source": {
				"type": "file"			}
}
}

--FILE
Content-Disposition: form-data; name="contentData"; fileName="Image.jpg"
Content-Type: application/octet-stream; charset=ISO-8859-1

<Binary File Data>

\n
--FILE--

```

## Create a translation workbench import job

This example uses the `/connect/i18n/twb/import` resource to create an asynchronous translation workbench import job using cURL.

```
curl -X POST "https://{instanceName}/services/data/v69.0/connect/i18n/twb/import" \
  -H 'Authorization: Bearer <session id>' \
  -H "Accept: application/json" \
  -F "file=@<absolute path to file>;type=application/octet-stream"
```

Here is the same example formatted for a REST client. A valid file must exist in the path you specify.

```
POST https://{instanceName}/services/data/v69.0/connect/i18n/twb/import
Authorization: Bearer {accessToken}
Content-Type: multipart/form-data; boundary=WebAppBoundary

--WebAppBoundary
Content-Disposition: form-data; name="file"; filename="my.stf"
Content-Type: application/octet-stream

<absolute path to file>

--WebAppBoundary--
```
