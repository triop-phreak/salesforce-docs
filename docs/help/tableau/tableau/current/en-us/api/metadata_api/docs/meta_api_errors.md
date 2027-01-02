---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3125b09a65854b275da3228d32bef95e3dbc14a4825d65c186845098d65918df
title: Common Errors
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/docs/meta_api_errors.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/docs/meta_api_errors.html
source_site: help.tableau.com
content_type: documentation
content_hash: 72b8ea13f3bf69711d3a0a482504e164f213cdcb27d5112254c82daddb95b7aa
description: Documentation for the Tableau Metadata API
---
# Common Errors

  

If a query encounters an error, the query results return an error name and description instead of query results.

**In this section**

## Common errors

The following errors can occur in your Metadata API query.

| Error | Error Type | Details |
| --- | --- | --- |
| ACCESS\_DENIED | Error | You are not authorized to use the Metadata API. |
| BACKFILL\_RUNNING | Warning | Still creating the Metadata API Store. Results from the query may be incomplete at this time. |
| FEATURE\_DISABLED | Error | Can’t run the query because the Metadata API has not been enabled yet. Run the ‘tsm maintenance metadata-services enable’ command to enable the Metadata API or contact your Tableau administrator. |
| FILTER\_REQUIRED | Error | Can’t run the query because you must be an admin. Alternatively, if you are not an admin, you can rerun the query with a field name filter to return results. |
| INHERITANCE\_INCOMPLETE | Warning | When queries run in filter mode, inheritance results might be incomplete. |
| INVALID\_ARGUMENT | Error | The query contains an undefined fragment ‘n’. Make sure to define the fragment. |
|   | Error | Can’t use nested fragments for shortcut query ‘n’. |
|   | Error | Can’t use “after” and “offset” pagination at the same time. Remove one of the arguments from the query. |
|   | Error | The query contains an invalid cursor. Make sure to use cursors of the same type. |
|   | Error | The query contains an invalid cursor. Make sure to use cursors that belong to the same site. |
|   | Error | A text filter can’t contain only the following characters: spaces or a single quotation mark. Replace the invalid characters and try again. |
|   | Error | Make sure the query contains the field you want to paginate on. |
| LINKED\_RESULTS\_INCOMPLETE | Warning | When queries run in filter mode, linked results might be incomplete. |
| MAX\_PAGE\_SIZE\_EXCEEDED | Warning | The value chosen for “first” exceeded the maximum page size, so the query results will be limited to the maximum page size instead of the value chosen for “first”. It is recommended that the value chosen for “first” be smaller than the maximum page size, or incomplete results may be returned. |
| NODE\_LIMIT\_EXCEEDED | Warning | Showing partial results. The request exceeded the ‘n’ node limit. Use pagination, additional filtering, or both in the query to adjust results. |
| PERMISSIONS\_MODE\_SWITCHED | Error | One or more of attributes used in your filter contain sensitive data. Your results have been automatically filtered to contain only the results you have permissions to see. |
| RATE\_EXCEEDED | Error | The rate of API requests exceeded what’s allowed. On Tableau Cloud, the query throttling configuration can’t be changed. On Tableau Server, if Metadata API users are seeing frequent RATE\_EXCEEDED errors, a Tableau Server administrator can adjust or disable throttling. See the [metadata.query.throttling.enabled \[↗\]](https://help.tableau.com/current/server/en-us/cli_configuration-set_tsm.htm#metadata_query_throttling_enabled), [metadata.query.throttling.queryCostCapacity \[↗\]](https://help.tableau.com/current/server/en-us/cli_configuration-set_tsm.htm#metadata_query_throttling_queryCostCapacity), and [metadata.query.throttling.tokenRefilledPerSecond \[↗\]](https://help.tableau.com/current/server/en-us/cli_configuration-set_tsm.htm#metadata_query_throttling_tokenRefilledPerSecond) settings for more information. |
| SITE\_DISABLED | Error | The Metadata API is not enabled for this site: ‘n’. |
| TIME\_LIMIT\_EXCEEDED | Warning | Can’t show all data because the timeout limit ‘n’ has been exceeded. Use pagination, additional filtering, or both in the query, and try again. |
| USER\_VISIBILITY\_IS\_LIMITED | Warning | The attributes used in your sort contain sensitive data so results exclude the sort. |

## Other errors

#### Some edge names do not exist on CanHaveLabels interface

Starting with Tableau Cloud March 2023 and Tableau Server 2023.1, DataQualityWarning.asset and DataQualityCertification.asset point to the CanHaveLabels interface instead of the Warnable and Certifiable interfaces. Though they share many of the same edge names, some edge names available on the Warnable and Certifiable interfaces do not exist on the CanHaveLabels interface, and queries that use those edges will now produce an error similar to the following:

> `Validation error of type FieldUndefined: Field 'dataQualityWarnings' in type` `'CanHaveLabels' is undefined @ 'dataQualityWarnings/asset/dataQualityWarnings'`

The following edges will produce an error like the above if referenced through DataQualityWarning.asset or DataQualityCertification.asset:

- hasActiveWarning
- dataQualityWarnings
- dataQualityWarningsConnection
- isCertified
- dataQualityCertifications
- dataQualityCertificationsConnection

**Example query that produces an error:**

```
query myQuery {
  dataQualityWarnings {
    asset {
      dataQualityWarnings {
        message
      }
    }
  }
}
```

The above query produces an error because the dataQualityWarnings.asset (which points to the CanHaveLabels interface) does not have a field named dataQualityWarnings. Before Tableau Cloud March 2023 and Tableau Server 2023.1, the query did not produce an error because dataQualityWarnings.asset pointed to the Warnable interface, and that interface did have a field named dataQualityWarnings.

The query should be adjusted to either:

- Resolution 1: Use the Labels type
- Resolution 2: use an [inline fragment \[↗\]](https://graphql.org/learn/queries/#inline-fragments) to match Warnable or Certifiable as required.

**Resolution 1: Use the labels edge instead of the dataQualityWarnings edge**

```
query myQuery {
  dataQualityWarnings {
    asset {
      labels {
        message
      }
    }
  }
}
```

**Resolution 2: Use an [inline fragment \[↗\]](https://graphql.org/learn/queries/#inline-fragments) to limit the interfaces to Warnable**

```
query myQuery {
  dataQualityWarnings {
    asset {
      ... on Warnable {
        dataQualityWarnings {
          message
        }
      }
    }
  }
}
```