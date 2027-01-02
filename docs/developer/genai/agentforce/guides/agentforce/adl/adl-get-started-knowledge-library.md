---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7fed7911a68fb0d461a95d6ff867fec773daee89b71df97e5cc03d9ad442a6e
title: Knowledge Library Example
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/adl/adl-get-started-knowledge-library.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/adl-get-started-knowledge-library.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3bb5d3191535e3927f4f2df11d94697124a252b4b1b9dbf6566bd5ee42a414cd
products:
  - Agentforce
---
# Knowledge Library Example

In this example, we create a knowledge library and learn how to work with data categories.

To complete this example, you must first get an access token and set up shell variables, as described in [Get Started with ADL API](https://developer.salesforce.com/docs/ai/agentforce/guide/adl-get-started.md).

## Step 1: Create a Knowledge Library

This step creates a new knowledge library. You must specify the Knowledge object fields to index. The `primaryIndexField1` and `primaryIndexField2` fields are required and can't be changed after creation.

All specified fields must exist on the Knowledge object (KnowledgeKAV) and be text-based types (STRING or TEXTAREA).

```shell
RESPONSE_ADL=$(curl -s -X POST "$ORG_URL/services/data/v66.0/einstein/data-libraries" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "masterLabel": "'"${ADL_Name}"'",
    "developerName": "'"${ADL_DevName}"'",
    "groundingSource": {
      "sourceType": "KNOWLEDGE",
      "knowledgeConfig": {
        "primaryIndexField1": "Title",
        "primaryIndexField2": "Summary",
        "contentFields": ["UrlName"]
      }
    }
  }')
echo "$RESPONSE_ADL" | jq '.'

LIBRARY_ID=$(echo "$RESPONSE_ADL" | jq -r '.libraryId')
echo "LIBRARY_ID: $LIBRARY_ID"
```

The curl command calls the `einstein/data-libraries` resource. For more information, see [ADL Resource Reference](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_adl.htm) in the Connect REST API Developer Guide.

**Expected Response:** JSON with `libraryId` and `groundingSource` fields.

### Create a Library with Data Categories

To scope the library to specific data categories, set `isDataCategoryRuleEnabled` to `true` and provide either category IDs or category names. You can't provide both in the same request. Data categories enable you to restrict what the knowledge library is allowed to search, ensuring strict governance.

**Using category names** (format: `groupDeveloperName.categoryDeveloperName`):

```shell
RESPONSE_ADL=$(curl -s -X POST "$ORG_URL/services/data/v66.0/einstein/data-libraries" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "masterLabel": "'"${ADL_Name}"'",
    "developerName": "'"${ADL_DevName}"'",
    "groundingSource": {
      "sourceType": "KNOWLEDGE",
      "knowledgeConfig": {
        "primaryIndexField1": "Title",
        "primaryIndexField2": "Summary",
        "contentFields": ["UrlName"],
        "isDataCategoryRuleEnabled": true,
        "dataCategorySelectionNames": ["Products.Hardware", "Products.Software"]
      }
    }
  }')
echo "$RESPONSE_ADL" | jq '.'

LIBRARY_ID=$(echo "$RESPONSE_ADL" | jq -r '.libraryId')
echo "LIBRARY_ID: $LIBRARY_ID"
```

**Using category IDs:**

```shell
RESPONSE_ADL=$(curl -s -X POST "$ORG_URL/services/data/v66.0/einstein/data-libraries" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "masterLabel": "'"${ADL_Name}"'",
    "developerName": "'"${ADL_DevName}"'",
    "groundingSource": {
      "sourceType": "KNOWLEDGE",
      "knowledgeConfig": {
        "primaryIndexField1": "Title",
        "primaryIndexField2": "Summary",
        "contentFields": ["UrlName"],
        "isDataCategoryRuleEnabled": true,
        "dataCategorySelectionIds": ["ka01234567890ABCAA", "ka01234567890ABCBB"]
      }
    }
  }')
echo "$RESPONSE_ADL" | jq '.'

LIBRARY_ID=$(echo "$RESPONSE_ADL" | jq -r '.libraryId')
echo "LIBRARY_ID: $LIBRARY_ID"
```

Category names are converted to IDs at creation time. Duplicate entries are silently de-duplicated.

## Step 2: Trigger Indexing

Index the Knowledge articles in the library.

```shell
curl -s -X POST "$ORG_URL/services/data/v66.0/einstein/data-libraries/$LIBRARY_ID/indexing" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  | jq '.'
```

**Expected Response:** includes `{ "status": "IN_PROGRESS" }`.

## Step 3: Poll Until Ready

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

**Expected Response:** After a few minutes, the status transitions to `READY`. This script exits when the status is READY, FAILED, or all stages report SUCCESS. The READY status requires chunking/embedding to complete for the SearchIndex. `ALL_STAGES_SUCCESS` means that the ADL pipeline is done even if SearchIndex processing is still pending.

## Step 4: Update the Knowledge Library

After the library reaches a READY status, you can update `contentFields` and data category configuration. The `primaryIndexField1` and `primaryIndexField2` fields are immutable after creation.

You can't update a library while indexing is in progress.

```shell
curl -s -X PATCH "$ORG_URL/services/data/v66.0/einstein/data-libraries/$LIBRARY_ID" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "groundingSource": {
      "knowledgeConfig": {
        "contentFields": ["UrlName", "Answer__c"],
        "isDataCategoryRuleEnabled": true,
        "dataCategorySelectionNames": ["Products.Hardware", "Support.Installation"]
      }
    }
  }' | jq '.'
```

**Expected Response:** Updated library details with the new configuration.

## Step 5: Get Library Details

```shell
curl -s "$ORG_URL/services/data/v66.0/einstein/data-libraries/$LIBRARY_ID" \
  -H "Authorization: Bearer $ACCESS_TOKEN" | jq '.'
```

**Expected Response:** Library details including configuration and status.

```json
{
  "dataSpaceScopeId": "9gTxx0000000001EAA",
  "description": "Verify primary fields maintain insertion order",
  "developerName": "knowledge_adl_testing_char_limit_issue_3",
  "groundingSource": {
    "groundingSourceType": "KNOWLEDGE",
    "knowledgeConfig": {
      "contentFields": ["Summary"],
      "dataCategorySelectionIds": [],
      "isDataCategoryRuleEnabled": false,
      "isRestrictToPublicArticle": false,
      "primaryIndexField1": "UrlName",
      "primaryIndexField2": "Title"
    }
  },
  "libraryId": "1JDxx0000004CfoGAE",
  "masterLabel": "Primary Field Order Test1",
  "retrieverId": "1Cxxx0000004CAeCAM",
  "retrieverLabel": "KA_knowledge_adl_testing_char_limit",
  "sourceType": "KNOWLEDGE",
  "status": "IN_PROGRESS"
}
```

## Step 6: Get Library Status

```shell
curl -s "$ORG_URL/services/data/v66.0/einstein/data-libraries/$LIBRARY_ID/status" \
  -H "Authorization: Bearer $ACCESS_TOKEN" | jq '.'
```

**Expected Response:** Status of the library assets.

```json
{
  "indexingStatus": {
    "lastUpdatedAt": 1781028766720,
    "libraryId": "1JDxx0000004CfoGAE",
    "stages": {
      "DATA_LAKE_OBJECT": {
        "completedAt": 1780945980000,
        "status": "SUCCESS"
      },
      "DATA_MODEL_OBJECT": {
        "completedAt": 1780945980000,
        "status": "SUCCESS"
      },
      "SEARCH_INDEX": {
        "completedAt": 1780945980000,
        "status": "SUCCESS"
      },
      "DATA_STREAM": {
        "completedAt": 1780945979000,
        "status": "SUCCESS"
      },
      "RETRIEVER": {
        "completedAt": 1780945980000,
        "status": "SUCCESS"
      }
    },
    "status": "IN_PROGRESS"
  }
}
```

## Step 7: Delete the Library

```shell
curl -s -X DELETE "$ORG_URL/services/data/v66.0/einstein/data-libraries/$LIBRARY_ID" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -w "\nHTTP Status: %{http_code}\n"
```

**Expected Response:** `HTTP Status: 204`.

A library can't be deleted if it's referenced by active resources such as agents.
