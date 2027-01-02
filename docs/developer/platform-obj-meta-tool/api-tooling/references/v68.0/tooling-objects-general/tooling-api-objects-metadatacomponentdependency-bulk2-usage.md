---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0b77695e0852567317be9ede10bf41e5ac5f88b275f77b257780fb96f4e497a
title: MetadataComponentDependency (Beta) Bulk API 2.0 Usage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects-general/tooling-api-objects-metadatacomponentdependency-bulk2-usage.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects-ref/tooling-api-objects-metadatacomponentdependency-bulk2-usage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c97da346ebc301cde156f2063f77e29f5ab70e3839b8f7baf539e04493fcaebc
products:
  - Salesforce Platform
---

# MetadataComponentDependency (Beta) Bulk API 2.0 Usage

Using Bulk API 2.0, you can query the MetadataComponentDependency Tooling API object and retrieve up to 100,000 records in a single query. Use SOQL queries to list the relationships between the metadata components in your org.

Bulk API 2.0 requests are returned in CSV format.

You can use the `WHERE` clause to filter your query.

```
{
"operation": "query",
"query": "select RefMetadataComponentName, RefMetadataComponentType, RefMetadataComponentId
    FROM MetadataComponentDependency
    WHERE RefMetadataComponentId = '01p0U000001ONbgQAG'"
}
```

## Create a Bulk API 2.0 Query Job

| Description          | URI                                       | HTTP Method |
| -------------------- | ----------------------------------------- | ----------- |
| Creates a query job. | `/services/data/vXX.X/tooling/jobs/query` | `POST`      |

This example creates a job that queries the Tooling API object MetadataComponentDependency.

```
curl --include --request POST \
--header "Authorization: OAuth token " \
--header "Accept: application/json " \
--header "Content-Type: application/json" \
--data '{
    "operation": "query",
    "query": "select MetadataComponentType FROM MetadataComponentDependency“
}' \
"https://instance.salesforce.com/services/data/v49.0/tooling/jobs/query"
```

The response is:

```
HTTP/1.1 200 OK
{
    "id" : "750R0000000$H8AAU",
    "operation" : "query",
    "object" : "MetadataComponentDependency",
    "createdById" : "005xx000001X9JAAS",
    "createdDate" : "2020-04-09T17:51:02.000+0000",
    "systemModstamp" : "2020-04-09T17:51:02.000+0000",
    "state" : "UploadComplete",
    "concurrencyMode" : "Parallel",
    "contentType" : "CSV",
    "apiVersion" : 49.0,
    "lineEnding" : "LF",
    "columnDelimiter" : "COMMA"
}
```

## Get Information About a Query Job

| Description                                       | URI                                                          | HTTP Method |
| ------------------------------------------------- | ------------------------------------------------------------ | ----------- |
| Gets information about all query jobs in the org. | `/services/data/vXX.X/tooling/jobs/query`                    | `GET`       |
| Gets information about one query job.             | `/services/data/vXX.X/tooling/jobs/query/queryJobId`         | `GET`       |
| Gets the results for a query job.                 | `/services/data/vXX.X/tooling/jobs/query/queryJobId/results` | `GET`       |

This example gets information about the job with ID `750R0000000$H8AAU`.

```
curl --include --request GET \
--header "Authorization: OAuth token" \
"https://instance.salesforce.com/services/data/v49.0/tooling/jobs/query/750R0000000$H8AAU"
```

The response is:

```
{
    "id" : "750R0000000$H8AAU",
    "operation" : "query",
    "object" : "MetadataComponentDependency",
    "createdById" : "005xx000001X9JAAS",
    "createdDate" : "2020-04-09T17:51:02.000+0000",
    "systemModstamp" : "2020-04-09T17:51:02.000+0000",
    "state" : "JobComplete",
    "concurrencyMode" : "Parallel",
    "contentType" : "CSV",
    "apiVersion" : 49.0,
    "jobType" : "V2Query",
    "lineEnding" : "LF",
    "columnDelimiter" : "COMMA",
    "numberRecordsProcessed" : 145,
    "retries" : 0,
    "totalProcessingTime" : 272}
```

## Abort or Delete a Query Job

| Description          | URI                                                  | HTTP Method |
| -------------------- | ---------------------------------------------------- | ----------- |
| Aborts a query job.  | `/services/data/vXX.X/tooling/jobs/query/queryJobId` | `PATCH`     |
| Deletes a query job. | `/services/data/vXX.X/tooling/jobs/query/queryJobId` | `DELETE`    |

This example aborts the job with ID `750R0000000$H8AAU`:

```
curl  --request PATCH \
--header "Authorization: OAuth token" \
--header "Content-Type: application/json" \
--data '{
    "state": "Aborted"
}' \
"https://instance.salesforce.com/services/data/v49.0/tooling/jobs/query/750R0000000$H8AAU"
```

The response is:

```
{
    "id": "750R0000000$H8AAU",
    "operation": "query",
    "object": "MetadataComponentDependency",
    "createdById" : "005xx000001X9JAAS",
    "createdDate" : "2020-04-09T17:51:02.000+0000",
    "systemModstamp" : "2020-04-09T17:51:02.000+0000",
    "state": "Aborted",
    "concurrencyMode": "Parallel",
    "contentType": "CSV",
    "apiVersion": 49.0
}
```

**See Also**

[Bulk API 2.0](https://developer.salesforce.com/docs/atlas.en-us.api_bulk_v2.meta/api_bulk_v2/)
