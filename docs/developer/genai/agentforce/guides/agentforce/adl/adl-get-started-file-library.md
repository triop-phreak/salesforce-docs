---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea4a43551a8be5a8bdea93f787eabf99b1dc57bdc21fac1b9857ac06bb07568b
title: File Library Example
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/adl/adl-get-started-file-library.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/adl-get-started-file-library.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce845fe562f22bf6900fed153af474caf2f2611b448222c68426944b6113df24
products:
  - Agentforce
---
# File Library Example

In this example, we create a library, add a file, index the file, and poll until the library is ready for use.

To complete this example, you must first get an access token and set up shell variables, as described in [Get Started with ADL API](https://developer.salesforce.com/docs/ai/agentforce/guide/adl-get-started.md).

## Step 1: Create a File Library

This step creates a new file (SFDRIVE) library and returns a presigned upload URL.

```shell
RESPONSE_ADL=$(curl -s -X POST "$ORG_URL/services/data/v66.0/einstein/data-libraries" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "masterLabel": "'"${ADL_Name}"'",
    "developerName": "'"${ADL_DevName}"'",
    "groundingSource": {
      "sourceType": "SFDRIVE"
    }
  }')
echo "$RESPONSE_ADL" | jq '.'

LIBRARY_ID=$(echo "$RESPONSE_ADL" | jq -r '.libraryId')
echo "LIBRARY_ID: $LIBRARY_ID"
```

The curl command calls the `einstein/data-libraries` resource. For more information, see [ADL Resource Reference](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_adl.htm) in the Connect REST API Developer Guide.

**Expected Response:** JSON with `libraryId` and `groundingSource` fields.

## Step 2: Wait for Upload Readiness

The library needs to provision Data 360 resources before files can be uploaded. This command polls for up to two minutes. If the resources aren't ready after two minutes, you can run the script block again.

```shell
echo "Checking upload readiness..."
READINESS=$(curl -s --max-time 130 \
"$ORG_URL/services/data/v66.0/einstein/data-libraries/$LIBRARY_ID/upload-readiness?waitMaxTime=120000" \
  -H "Authorization: Bearer $ACCESS_TOKEN")
echo "$READINESS" | jq '.'
```

**Expected Response:** includes `{ "ready": true }`

## Step 3: Get Presigned Upload URLs

Request presigned URLs for your files. If you call `file-upload-urls` before the Data 360 resources are ready, a HTTP status of 400 is returned and you must wait for the `upload-readiness` call in the previous step to indicate readiness before you retry.

```shell
FILE_BASENAME=$(basename "$FILE_NAME")

RESPONSE=$(curl -s -X POST "$ORG_URL/services/data/v66.0/einstein/data-libraries/$LIBRARY_ID/file-upload-urls" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "files": [
      { "fileName": "'"${FILE_BASENAME}"'" }
    ]
  }')
echo "$RESPONSE" | jq '.'

PRESIGNED_URL=$(echo "$RESPONSE" | jq -r '.uploadUrls[0].uploadUrl')
FILE_PATH_S3=$(echo "$RESPONSE" | jq -r '.uploadUrls[0].filePath')
```

You get a presigned URL for each file in the `files` array. You can upload a maximum of 1000 files to a library.

Pre-signed URLs are available for 15 mins only before they expire.

## Step 4: Upload a File

Extract the presigned URL and headers from the creation response, and upload the PDF file. ADL files are stored in a Salesforce-managed S3 bucket in AWS.

```shell
UPLOAD_HEADERS=()
while IFS='=' read -r key value; do
  UPLOAD_HEADERS+=(-H "$key: $value")
done < <(echo "$RESPONSE" | jq -r '.uploadUrls[0].headers | to_entries[] | "\(.key)=\(.value)"')

curl -X PUT "${PRESIGNED_URL}" \
    "${UPLOAD_HEADERS[@]}" \
    --data-binary @"${FILE_NAME}" \
    -w "\nHTTP Status: %{http_code}\n"
```

The presigned URL includes headers. You must parse the header and send it (`UPLOAD_HEADERS`) to S3.

**Expected Response:** `HTTP Status: 200`

## Step 5: Trigger Indexing

Index the library resources, including the uploaded file.

```shell
FILE_SIZE=$(stat -f%z "$FILE_NAME" 2>/dev/null || stat -c%s "$FILE_NAME")

curl -s -X POST "$ORG_URL/services/data/v66.0/einstein/data-libraries/$LIBRARY_ID/indexing" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "uploadedFiles": [
      { "filePath": "'"${FILE_PATH_S3}"'", "fileSize": '"$FILE_SIZE"' }
    ]
  }' | jq '.'
```

**Expected Response:** includes `{ "status": "IN_PROGRESS" }`

## Step 6: Poll Until Ready

This command loops every 10 seconds until the status is READY or FAILED.

```shell
while true; do
  STATUS_RESPONSE=$(curl -s "$ORG_URL/services/data/v66.0/einstein/data-libraries/$LIBRARY_ID/status" \
    -H "Authorization: Bearer $ACCESS_TOKEN")
  STATUS=$(echo "$STATUS_RESPONSE" | jq -r '.indexingStatus.status')
  ALL_STAGES_SUCCESS=$(echo "$STATUS_RESPONSE" | jq -r '
    [.indexingStatus.stages[]?.status] | all(. == "SUCCESS") and length > 0')
  echo "Status: $STATUS | All stages SUCCESS: $ALL_STAGES_SUCCESS"
  if [ "$STATUS" = "READY" ] || [ "$STATUS" = "FAILED" ] || [ "$ALL_STAGES_SUCCESS" = "true" ]; then
    echo "$STATUS_RESPONSE" | jq '.'
    break
  fi
  sleep 10
done

```

**Expected:** After a few minutes, the status transitions to `READY`. This script exits when the status is READY, FAILED, or all stages report SUCCESS. The READY status requires chunking/embedding to complete for the SearchIndex. `ALL_STAGES_SUCCESS` means that the ADL pipeline is done even if SearchIndex processing is still pending.

After the library is READY or `ALL_STAGES_SUCCESS` is true, you can add more files to the library.

## Step 7: Get Upload URLs for New Files

Now, let's see how to add a second file to a library. Update the path for NEW_FILE and run this command block.

```shell
NEW_FILE="/Users/yourname/Downloads/file2.pdf"
NEW_FILE_BASENAME=$(basename "$NEW_FILE")

RESPONSE=$(curl -s -X POST "$ORG_URL/services/data/v66.0/einstein/data-libraries/$LIBRARY_ID/file-upload-urls" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "files": [
      { "fileName": "'"${NEW_FILE_BASENAME}"'" }
    ]
  }')
echo "$RESPONSE" | jq '.'

PRESIGNED_URL=$(echo "$RESPONSE" | jq -r '.uploadUrls[0].uploadUrl')
FILE_PATH_S3=$(echo "$RESPONSE" | jq -r '.uploadUrls[0].filePath')
echo "$PRESIGNED_URL"
echo "$FILE_PATH_S3"
```

## Step 8: Upload the New File

```shell
UPLOAD_HEADERS=()
while IFS='=' read -r key value; do
  UPLOAD_HEADERS+=(-H "$key: $value")
done < <(echo "$RESPONSE" | jq -r '.uploadUrls[0].headers | to_entries[] | "\(.key)=\(.value)"')

curl -X PUT "${PRESIGNED_URL}" \
    "${UPLOAD_HEADERS[@]}" \
    --data-binary @"${NEW_FILE}" \
    -w "\nHTTP Status: %{http_code}\n"
```

**Expected Response:** `HTTP Status: 200`

## Step 9: Register the New File

This command adds a second file to the existing file library. It automatically triggers search index re-hydration so you don't need a separate `indexing` call, which you needed for the first file.

```shell
NEW_FILE_SIZE=$(stat -f%z "$NEW_FILE" 2>/dev/null || stat -c%s "$NEW_FILE")

curl -s -X POST "$ORG_URL/services/data/v66.0/einstein/data-libraries/$LIBRARY_ID/files" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "uploadedFiles": [
      { "filePath": "'"${FILE_PATH_S3}"'", "fileSize": '"$NEW_FILE_SIZE"' }
    ]
  }' | jq '.'
```

**Expected Response:** includes `{ "filesAccepted": 1 }`

Congratulations! You successfully added a second file to your library.
