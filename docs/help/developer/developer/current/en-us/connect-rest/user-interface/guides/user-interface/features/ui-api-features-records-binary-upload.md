---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 802327e6e935b4fab06a7641a7577b2124194fafa4d6c1236b4dc8752c11a939
title: Upload Binary Files
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/user-interface/guides/user-interface/features/ui-api-features-records-binary-upload.md
canonical_url: https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-features-records-binary-upload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c42d39a275c53c8ce6dded2561583291fda36e22e930686f152f1822514565a
products:
  - Salesforce Platform
---

# Upload Binary Files

If a record has a Base64 field, you can upload binary data to the field when you create or update a record.

The field determines the binary data file size limit. For example, the `ContentNote.Content` field has a different limit than the `Attachment.Body` field. For information about fields, see [Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm) in _Object Reference for Salesforce and Lightning Platform_.

There are two ways to upload a binary file in request.

- [Upload Binary Files in a Multipart/Form-Data Request](#upload-binary-files-in-a-multipartform-data-request)
- [Upload Binary Files in a JSON Request Body](#upload-binary-files-in-a-json-request-body)

## Upload Binary Files in a Multipart/Form-Data Request

To upload a binary file, create a multipart request with a part that contains the JSON request body required by the resource, and a part for each file you want to upload. Each file must have its own part. To upload binary data to multiple fields, add a part for each field. The part names must match the field names.

Let’s [create](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/createRecord) a ContentNote record and upload a binary file to its [`Content`](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentnote.htm) field, which is the content or body of the note.

This [curl](https://curl.haxx.se/) example performs a multi-part request that contains the JSON request body and the binary file.

```nolang
curl -v -H 'Authorization: Bearer 00Dxx0000001gER!ARoAQFFeB_55d8B3Sh....'
  -F 'json={"apiName": "ContentNote","fields": {"Title": "My List of Things"}};type=application/json'
  -F 'Content=@note.txt;type=application/octet-stream'
  -X POST 'http://{instance-name}.salesforce.com/services/data/v69.0/ui-api/records'
```

The first part, starting with `-F`, contains the JSON request body that the `/ui-api/records` resource requires. The request body contains the API name of the record (`ContentNote`) and the title of the record (`My List of Things`). The part name must be `json`.

The second part, starting with the second `-F`, contains the binary file. The part name must match the name of the Base64 field to which the data is uploaded. The ContentNote Base64 field name is `Content`, and the plain text file we’re uploading is `note.txt`.

## Upload Binary Files in a JSON Request Body

The JSON format doesn’t support binary data. To upload a binary file in a JSON payload, encode the file using [Base64](https://en.wikipedia.org/wiki/Base64) encoding.

In this sample Record Input JSON request body, the `Content` property contains the file as a Base64 encoded string.

```nolang
{
"apiName": "ContentNote",
"fields": {
  "Content": "SGksIFRoaXMgaXMgYmFzZTY0",
  "Title": "Sample Title"
  }
}
```

This curl example creates a ContentNote record and uploads the file.

```nolang
curl -X POST -H 'Authorization: Bearer 00Dxx0000001gER!ARoAQFFeB_55d8B3Sh...'
  -H 'Content-Type: application/json' -H "Content-type: application/json"
  -d '{"apiName": "ContentNote","fields": {"Content": "SGksIFRoaXMgaXMgYmFzZTY0","Title": "Sample Title"} }'
  'http://{instance-name}.salesforce.com/services/data/v69.0/ui-api/records'
```

**See Also**

- [Create or Clone a Record](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/createRecord)
- [Update a Record](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/updateRecord)
