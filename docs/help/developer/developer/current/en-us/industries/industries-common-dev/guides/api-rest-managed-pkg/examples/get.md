---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0419634c6e223b8265cfea552d45c7575a5ba7e9c64c4e3e19cfe0d852b56493
title: Get Operation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/api-rest-managed-pkg/examples/get.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/get.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d29906edfc31f558a095f381073c83db5cd4ad4bbbe5d32dea01df8b16f70614
products:
  - Industry Solutions
---

# Get Operation

Get information for one individual, some individuals, or all individuals in your org, including all individuals with changes since a specific date.

The Industries REST API retrieves information from your org about:

- [A specific individual](#retrieve-one-individual)
- [All individuals](#retrieve-all-individuals)
- [Individuals with changes since a certain date](#retrieve-individuals-with-changes)

## Retrieve One Individual

This request retrieves a specific individual, identified by the individual’s ID value.



```nolang
/services/apexrest/v1/individual/individual_id
```

The `individual_id` value is a string that uniquely identifies the individual. The response body follows this format:



```nolang
{
  "statusCode" : 3,
  "responseBody" : {
    "nextRecordUrl" : null,
    "individuals" : {
      individualid__c : {
        [Values omitted]
      },
    }
  },
  "message" : "Number of Individuals retrieved: 1"
}
```

The fields and values returned are omitted here to save space. You can specify which fields to omit by using [filtering](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/filter.md).

## Retrieve All Individuals

This request returns all individuals in your org. By default, a maximum of 200 individuals are returned at one time, but you can lower the number with the `limit` parameter. If there are more than 200 individuals, you can page through the results, retrieving all the individuals in batches from different offsets. The `offset` parameter specifies the end of the last batch retrieved. For example, to retrieve 100 individuals at a time:

1.  Request the first 100 with an offset of 0.
2.  Request the second 100 with an offset of 100.
3.  Request the third 100 with an offset of 200.
4.  Continue until you’ve retrieved all records.

The `nextRecordUrl` builds the next request for you. Here’s the REST code for this example.

First, the initial GET request. We’ve omitted the offset value because it would be zero for a first request.



```nolang
/services/apexrest/v1/individual/?limit=100
```

And then the response:



```nolang
{
  "statusCode" : 8,
  "responseBody" : {
    "nextRecordUrl" : "/v1/individual/?limit=100&offset=100",
    "individuals" : {
      [Values omitted]
    }
  },
  "message" : " Number of Individuals retrieved: 100"
}
```

The [status code](https://developer.salesforce.com/docs/industries/industries-common-dev/quickstart/status-codes.md) tells us that the read operation isn’t finished. The next record URL tells us how to retrieve the next batch of records. Our next request is:



```nolang
/services/apexrest/v1/individual/?limit=100&offset=100
```

Notice how we used the previous response’s `nextReordURL` value in the new request. The response is:



```nolang
{
  "statusCode" : 8,
  "responseBody" : {
    "nextRecordUrl" : "/v1/individual/?limit=100&offset=200",
    "individuals" : {
      [Values omitted]
    }
  },
  "message" : " Number of Individuals retrieved: 100"
}
```

According to the status code, more records remain. The next record URL value is almost the same as the previous value. The only difference is that the offset is now 200, because we’ve read the first 200 records. If we have 240 records total, the next request gets the remainder.



```nolang
/services/apexrest/v1/individual/?limit=100&offset=200
```

The response is:



```nolang
{
  "statusCode" : 3,
  "responseBody" : {
    "nextRecordUrl" : "null",
    "individuals" : {
      [Values omitted]
    }
  },
  "message" : " Number of Individuals retrieved: 40"
}
```

The status code shows that the read is complete and the next record URL is not set because there are no more records. The message tells us that we retrieved 40 individuals, instead of the 100 we expected.

## Retrieve Individuals with Changes

A common task is to get only those individuals with changes since a certain date. For example, you need all individuals that are new or have changes since the last quarterly report. You specify the date with the number of days to today from the past date. For example, today’s date is May 11, 2016, and you want the records created or changed since January 1, 2016 for all individuals. Set `duration` to 131, the number of days from January 1 to May 11. You use the `limit`, `offset`, and `nextRecordUrl` parameters in the same way as when retrieving multiple individuals.

Let’s get all the records created or modified in the last week. Here’s the GET request.



```nolang
/services/apexrest/v1/individual/?duration=7&limit=100&offset=0
```

And the response:



```nolang
{
  "statusCode" : 8,
  "responseBody" : {
    "nextRecordUrl" : "/v1/individual/?duration=7&limit=100&offset=100",
    "individuals" : {
      [Values omitted]
    }
  },
  "message" : " Number of Individuals retrieved: 100"
}
```

We see from the status code that there are more records, and the `nextRecordUrl` value has prepared our next request.



```nolang
/services/apexrest/v1/individual/?duration=7&limit=100&offset=100
```

Here’s the response:



```nolang
{
  "statusCode" : 3,
  "responseBody" : {
    "nextRecordUrl" : "null",
    "individuals" : {
      [Values omitted]
    }
  },
  "message" : " Number of Individuals retrieved: 95"
}
```

This time we got 95 records, so we know that 195 records were created or modified in the past week.
