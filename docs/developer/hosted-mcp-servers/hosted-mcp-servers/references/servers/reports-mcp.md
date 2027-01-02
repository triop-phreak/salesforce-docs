---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2583249ae3300aea9fa7c43cef69bc8420817c82f3e67497a65e3303374a9757
title: Reports MCP Server (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/references/servers/reports-mcp.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/reports-mcp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 961fa2a46ae90fd19808e5aa7b5ce13ce53fc8b5f406c4a314eac89df543a898
products:
  - Salesforce Platform
---
# Reports MCP Server (Beta)

**important:** Reports MCP server is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

The `platform/reports` server exposes Lightning Reports and Dashboards capabilities through MCP, so agents can retrieve report data, generate insights, create and modify reports, and run dashboards from supported AI clients, including ChatGPT, Claude, and Cursor.

Use this server to:

- Access reports and dashboards with natural language: ask questions about report data, generate insights, and refresh dashboards directly from a supported MCP-compliant AI client
- Ground AI responses in current Salesforce report data so users work from the same data available in Lightning Experience
- Create reports and modify existing reports by updating filters, groupings, and criteria without using the Salesforce user interface

## Prerequisites

- **API version:** v68.0 and later
- **Agent registered** in the Headless Toolkit App. Registering your agent sets up the External Client App for you in the background. The Reports MCP Server requires a registered agent, even if you already connect to other hosted MCP servers through an External Client App.
- **MCP client** installed and configured with OAuth authentication

For setup instructions, see [Set Up Your Org](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/setup-overview.html).

## Server URL

Use these server URLs to access the production and sandbox versions of the reports server.

- **Production:** `https://api.salesforce.com/platform/mcp/v1/analytics/reports`

- **Sandbox/Scratch:** `https://api.salesforce.com/platform/mcp/v1/sandbox/analytics/reports`

## Activate the Beta Server

1. From Setup, in the Quick Find box, enter `MCP Servers`, and then select **MCP Servers**.
2. Find **reports** in the list of servers.
3. Click **Activate**.

## Example Prompts

- "Show me my open opportunities by stage"
- "Summarize the key insights from the Sales Performance dashboard"
- "Which reports in my org have 'pipeline' in the name?"
- "Run the 'Regional Sales Summary' report but filter it to show only the West region"
- "Create a new Accounts with Contacts report and save it to the Sales Reports folder"
- "Force the Regional Sales dashboard to re-run all its queries now"

---

## Available Tools

The `platform/reports` server provides 20 tools. They are grouped below by capability.

**Report Discovery and Retrieval**

- `get_report`: get a report's results as CSV by default, or as full `factMap` JSON with `format=json`; a synchronous run returns up to 2,000 detail rows
- `get_report_by_name`: get report results by exact, case-insensitive report name (label); uses only the first report if several share the label
- `run_soql_query`: run a SOQL query to list or find reports, such as recently modified reports

**Report Execution and Analysis**

- `run_report`: run a saved report by ID with optional `reportMetadata` overrides that apply only to this run
- `query_report`: run a report from the metadata JSON you provide without saving it

**Report Types and Metadata**

- `get_report_types`: list or search available standard and custom report types
- `describe_report_type`: describe a report type's available fields, categories, and related objects
- `get_report_type_layout`: get the sections and columns currently exposed by a custom report type

**Dashboard Read**

- `describe_dashboard`: get a dashboard's schema, layout, and component definitions without running queries
- `get_dashboard_results`: run a dashboard and return results for all components
- `get_dashboard_status`: get the refresh status of each dashboard component

**Org Metadata**

- `describe_global`: list the sObjects available in the org
- `describe_sobject`: describe one sObject's fields, types, relationships, and create and update constraints

**Report and Dashboard Write** _(always confirm before running destructive operations)_

- `update_filter`: update a saved report's filter metadata, re-run the report, and return a preview of the results; doesn't permanently save filter changes without explicit user confirmation
- `create_report`: create a new saved report, optionally cloned from an existing report
- `update_report`: update a saved report's metadata, such as its name or filters
- `delete_report`: permanently delete a saved report
- `create_report_type`: create a custom report type live in the org
- `save_report_type_layout`: replace a custom report type's field layout to restrict which fields it exposes
- `refresh_dashboard`: asynchronously re-run all dashboard component queries

## Considerations

**Row limit:** Tools that run a report synchronously (`get_report`, `get_report_by_name`, `run_report`, `query_report`, and `update_filter`) return up to 2,000 detail rows. If a report matches more rows, the results are truncated without an error or warning. To get complete results, add filters so that the report returns fewer than 2,000 rows. The same limit applies to each dashboard component, so `get_dashboard_results` can also return truncated data.

### 1\. `get_report` — retrieve report results by ID

Get a report's results. Returns CSV by default (a `csvContent` string plus column metadata in `reportMetadata`). To get the full `factMap` JSON response, pass `format=json`. The JSON response has the same structure as the REST API `GET /analytics/reports/{reportId}` response.

**Params:**

- `reportId` (required)
- `format` (optional) — `csv` or `json`

Input schema:

```json
{
  "type": "object",
  "properties": {
    "reportId": {
      "type": "string",
      "description": "The ID of the report to run",
      "metadata": {
        "fullyQualifiedName": "GET.getReport.path_parameter.reportId"
      }
    },
    "format": {
      "type": "string",
      "description": "Output format. Defaults to 'csv' (csvContent string plus column metadata). Pass 'json' to get the full factMap JSON response instead.",
      "metadata": {
        "fullyQualifiedName": "GET.getReport.query_parameter.format"
      }
    }
  },
  "additionalProperties": false,
  "required": ["reportId"]
}
```

### 2\. `get_report_by_name` — retrieve report results by report name

Get report results by report name (label). The match is an exact, case-insensitive equality on `Report.Name` and returns one report. If several reports share the label, the tool uses only the first. If no report has that label, the call fails. Pass `format=csv` for CSV. If you omit `format`, the response is the `factMap` JSON result.

**Params:**

- `reportName` (optional in the schema, but effectively required) — the name or label of the report; the call fails if no report has that label
- `format` (optional) — pass `csv` for CSV format

Input schema:

```json
{
  "type": "object",
  "properties": {
    "format": {
      "type": "string",
      "description": "Output format - use 'csv' to get CSV results (same as REST API Accept: text/csv)",
      "metadata": {
        "fullyQualifiedName": "GET.getReportByName.query_parameter.format"
      }
    },
    "reportName": {
      "type": "string",
      "description": "The name (label) of the report to get",
      "metadata": {
        "fullyQualifiedName": "GET.getReportByName.query_parameter.reportName"
      }
    }
  },
  "additionalProperties": false
}
```

### 3\. `run_soql_query` — search or list reports using SOQL

Run a SOQL query and return the matching records. Use this tool to list or find reports. This tool is the right choice for finding recently modified reports. The `get_report` and `run_report` tools return only one report, and you must have that report's ID.  
To list reports by when they were last modified, use exactly: `SELECT Id, Name, FolderName, LastModifiedDate FROM Report ORDER BY LastModifiedDate DESC LIMIT 50`.

**Important:** Select only simple scalar fields (`Id`, `Name`, `FolderName`, `LastModifiedDate`, `CreatedDate`). Don't select `OwnerId` or other relationship or reference fields, and always include a `LIMIT`. These practices keep the response small and avoid a known server-side error on relationship fields. Pass a returned report ID to `get_report` to get the report's data as CSV.

**Params:**

- `q` (required) — SOQL query string
- `Sforce-Query-Options` (optional) — batch size header, for example `batchSize=1000`

Input schema:

```json
{
  "type": "object",
  "properties": {
    "q": {
      "type": "string",
      "description": "A SOQL query. To create a valid URI, replace spaces in the query string with a plus sign + or with %20. For example: SELECT+Name+FROM+MyObject. If the SOQL query string is invalid, a MALFORMED_QUERY response is returned. A required query parameter.",
      "metadata": {
        "fullyQualifiedName": "GET.query.query_parameter.q"
      }
    },
    "Sforce-Query-Options": {
      "type": "string",
      "description": "An optional header specifying the batch size. Batch size is a numeric value that specifies the number of records returned for a query request. Child objects count toward the number of records for the batch size. For example, in relationship queries, multiple child objects are returned per parent row returned. The default is 2,000; the minimum is 200, and the maximum is 2,000. There is no guarantee that the requested batch size is the actual batch size. Changes are made as necessary to maximize performance. The format is batchSize=XXXX. For example: Sforce-Query-Options: batchSize=1000.",
      "metadata": {
        "fullyQualifiedName": "GET.query.query_parameter.Sforce-Query-Options"
      }
    }
  },
  "additionalProperties": false,
  "required": ["q"]
}
```

### 4\. `run_report` — execute a saved report with optional overrides

Run a saved report by ID with optional `reportMetadata` overrides, such as `reportFilters`. Overrides apply only to this run and are not saved on the report. The response is the `factMap` JSON result. Use `get_report` when you have the report ID and want CSV by default, and use `query_report` when no saved report ID exists.

**Params:**

- `reportId` (required)
- `format` (optional) — `csv` or `json`
- `reportMetadata` (optional) — metadata overrides
- `attributes` (optional)
- `reportExtendedMetadata` (optional)
- `reportTypeMetadata` (optional)

Input schema:

```json
{
  "type": "object",
  "properties": {
    "reportId": {
      "type": "string",
      "description": "The ID of the report to run",
      "metadata": {
        "fullyQualifiedName": "POST.runReport.path_parameter.reportId"
      }
    },
    "format": {
      "type": "string",
      "description": "Output format. Defaults to 'csv' (csvContent string plus column metadata). Pass 'json' to get the full factMap JSON response instead.",
      "metadata": {
        "fullyQualifiedName": "POST.runReport.query_parameter.format"
      }
    },
    "attributes": {
      "type": "object",
      "description": "ApiReportRunResultAttributes - result attributes (same as REST API)",
      "metadata": {
        "fullyQualifiedName": "POST.runReport.body.attributes"
      }
    },
    "reportExtendedMetadata": {
      "type": "object",
      "description": "ApiReportExtendedMetadata - extended metadata (same as REST API)",
      "metadata": {
        "fullyQualifiedName": "POST.runReport.body.reportExtendedMetadata"
      }
    },
    "reportMetadata": {
      "type": "object",
      "description": "ApiReportRegularMetadata - report metadata overrides (same as REST API)",
      "metadata": {
        "fullyQualifiedName": "POST.runReport.body.reportMetadata"
      }
    },
    "reportTypeMetadata": {
      "type": "object",
      "description": "ApiReportTypeMetadata - report type metadata (same as REST API)",
      "metadata": {
        "fullyQualifiedName": "POST.runReport.body.reportTypeMetadata"
      }
    }
  },
  "additionalProperties": false,
  "required": ["reportId"]
}
```

### 5\. `query_report` — run a report without saving it

Query a report without saving it (same as REST API `POST /analytics/reports/query`). This tool runs a report based on the POST metadata JSON that you provide. Use this tool when no saved report ID exists.

**Params:**

- `reportMetadata` (optional) — report definition object with sub-fields `detailColumns`, `folderId`, `groupingsAcross`, `groupingsDown`, `name`, `reportFilters`, `reportFormat`, `reportType`
- `attributes` (optional)
- `reportExtendedMetadata` (optional)
- `reportTypeMetadata` (optional)

Input schema:

```json
{
  "type": "object",
  "properties": {
    "attributes": {
      "type": "object",
      "description": "ApiReportRunResultAttributes - result attributes (same as REST API)",
      "metadata": {
        "fullyQualifiedName": "POST.queryReport.body.attributes"
      }
    },
    "reportExtendedMetadata": {
      "type": "object",
      "description": "ApiReportExtendedMetadata - extended metadata (same as REST API)",
      "metadata": {
        "fullyQualifiedName": "POST.queryReport.body.reportExtendedMetadata"
      }
    },
    "reportMetadata": {
      "type": "object",
      "description": "Report definition (subset of REST API ApiReportMetadata.reportMetadata). Field names match the REST API exactly, so the same body works against POST /analytics/reports.",
      "properties": {
        "detailColumns": {
          "type": "array",
          "description": "Field API names to show as report columns (e.g. ACCOUNT.NAME, ACCOUNT.TYPE). If omitted, Salesforce uses the report type's default columns.",
          "items": {
            "type": "string"
          }
        },
        "folderId": {
          "type": "string",
          "description": "ID of the folder to save the report in. Defaults to the running user's private reports folder."
        },
        "groupingsAcross": {
          "type": "array",
          "description": "Column groupings (the fields grouped across the columns). Used by MATRIX format.",
          "items": {
            "type": "object",
            "description": "A report grouping (maps to REST API ApiDimensionColumn).",
            "properties": {
              "dateGranularity": {
                "type": "string",
                "description": "For date/time grouping fields, the bucket size, e.g. Day, Week, Month, Quarter, Year. Omit for non-date groupings."
              },
              "name": {
                "type": "string",
                "description": "Field API name to group by."
              },
              "sortOrder": {
                "type": "string",
                "description": "Sort order for the grouping (Asc or Desc)."
              }
            }
          }
        },
        "groupingsDown": {
          "type": "array",
          "description": "Row groupings (the fields the report is grouped by down the rows). Used by SUMMARY and MATRIX formats.",
          "items": {}
        },
        "name": {
          "type": "string",
          "description": "Display name/title of the report."
        },
        "reportFilters": {
          "type": "array",
          "description": "Field filters applied to the report.",
          "items": {
            "type": "object",
            "description": "A single field filter on a report (maps to REST API ApiFilterInfo).",
            "properties": {
              "column": {
                "type": "string",
                "description": "Field API name to filter on (e.g. ACCOUNT.INDUSTRY)."
              },
              "operator": {
                "type": "string",
                "description": "Filter operator, e.g. equals, notEqual, lessThan, greaterThan, contains, startsWith."
              },
              "value": {
                "type": "string",
                "description": "Value to compare against."
              }
            }
          }
        },
        "reportFormat": {
          "type": "string",
          "description": "Report format. REQUIRED when creating a new report. Must be one of the uppercase values TABULAR, SUMMARY, MATRIX, MULTI_BLOCK (TABULAR is the simple flat list and the usual default)."
        },
        "reportType": {
          "type": "object",
          "description": "Identifies the report type a report is built on.",
          "properties": {
            "label": {
              "type": "string",
              "description": "Optional display label of the report type."
            },
            "type": {
              "type": "string",
              "description": "The report-type API name (NOT the object name). For standard objects this differs from the object name, e.g. AccountList, ContactList, CaseList, LeadList, Opportunity. Use the get_report_types tool to discover valid report-type API names."
            }
          }
        }
      },
      "metadata": {
        "fullyQualifiedName": "POST.queryReport.body.reportMetadata"
      }
    },
    "reportTypeMetadata": {
      "type": "object",
      "description": "ApiReportTypeMetadata - report type metadata (same as REST API)",
      "metadata": {
        "fullyQualifiedName": "POST.queryReport.body.reportTypeMetadata"
      }
    }
  },
  "additionalProperties": false
}
```

### 6\. `get_report_types` — list available report types

List or search available report types (standard and custom). Use the `search` parameter to filter by label or API name (for example, 'Account', 'Opportunity', or 'Custom'). Results are capped at 200, so always pass a search term to narrow them. Requires the Manage Custom Report Types permission.

**Params:** `search` (optional) — case-insensitive filter by label or API name

Input schema:

```json
{
  "type": "object",
  "properties": {
    "search": {
      "type": "string",
      "description": "Optional case-insensitive term to filter report types by label or API name",
      "metadata": {
        "fullyQualifiedName": "GET.getReportTypes.query_parameter.search"
      }
    }
  },
  "additionalProperties": false
}
```

### 7\. `describe_report_type` — inspect a report type's fields and categories

Describe a specific report type—its available fields, categories, and related objects. Use this tool to understand what fields are available before creating or running a report. Pass the report type API name (the 'type' value returned by `get_report_types`, for example, `AccountList` or `OpportunityHistory`). Requires the Manage Custom Report Types permission.

**Params:** `reportType` (required) — API name of the report type

Input schema:

```json
{
  "type": "object",
  "properties": {
    "reportType": {
      "type": "string",
      "description": "apiName of the report type",
      "metadata": {
        "fullyQualifiedName": "GET.describeReportType.path_parameter.reportType"
      }
    }
  },
  "additionalProperties": false,
  "required": ["reportType"]
}
```

### 8\. `get_report_type_layout` — get a custom report type's current column layout

Get the field layout of a custom report type—its sections and, for each section, the columns (fields) now exposed. Every column returns `crtObjectName`, `columnNameOrId`, `crtColumnId`, and `defaultSelected`. A newly created report type exposes all fields of its objects, so call this tool to discover the exact column identifiers to pass to `save_report_type_layout` when you trim fields. Pass the report type API name (the 'type' value returned by `get_report_types`). Requires the Manage Custom Report Types permission.

**Params:** `reportType` (required) — API name of the report type

Input schema:

```json
{
  "type": "object",
  "properties": {
    "reportType": {
      "type": "string",
      "description": "apiName of the report type",
      "metadata": {
        "fullyQualifiedName": "GET.getReportTypeLayout.path_parameter.reportType"
      }
    }
  },
  "additionalProperties": false,
  "required": ["reportType"]
}
```

### 9\. `describe_dashboard` — get a dashboard's structure without executing queries

Get dashboard metadata schema, layout, and component definitions without running queries (same as REST API `GET /analytics/dashboards/{dashboardId}/describe`).

**Params:** `dashboardId` (required)

Input schema:

```json
{
  "type": "object",
  "properties": {
    "dashboardId": {
      "type": "string",
      "description": "The ID of the dashboard to describe",
      "metadata": {
        "fullyQualifiedName": "GET.describeDashboard.path_parameter.dashboardId"
      }
    }
  },
  "additionalProperties": false,
  "required": ["dashboardId"]
}
```

### 10\. `get_dashboard_results` — execute a dashboard and return live data

Run the dashboard and return results for all components (same as REST API `GET /analytics/dashboards/{dashboardId}`). Each component is backed by a report or query. Components share the synchronous limit of about 2,000 rows that applies to a direct report run, so a component that shows a round number of rows can be truncated. Don't present the result as the complete underlying dataset.

**Params:**

- `dashboardId` (required)
- `runningUser` (optional) — user ID to render the dashboard as for dynamic or `RUNNING_USER` dashboards; defaults to the current user

Input schema:

```json
{
  "type": "object",
  "properties": {
    "dashboardId": {
      "type": "string",
      "description": "The ID of the dashboard",
      "metadata": {
        "fullyQualifiedName": "GET.getDashboardResults.path_parameter.dashboardId"
      }
    },
    "runningUser": {
      "type": "string",
      "description": "User ID to render the dashboard as (for dynamic/RUNNING_USER dashboards). Defaults to the current user.",
      "metadata": {
        "fullyQualifiedName": "GET.getDashboardResults.query_parameter.runningUser"
      }
    }
  },
  "additionalProperties": false,
  "required": ["dashboardId"]
}
```

### 11\. `get_dashboard_status` — poll per-component refresh status

Get the refresh status of each dashboard component (same as REST API `GET /analytics/dashboards/{dashboardId}/status`). Use this tool to poll after you call `refresh_dashboard`.

**Params:** `dashboardId` (required)

Input schema:

```json
{
  "type": "object",
  "properties": {
    "dashboardId": {
      "type": "string",
      "description": "The ID of the dashboard",
      "metadata": {
        "fullyQualifiedName": "GET.getDashboardStatus.path_parameter.dashboardId"
      }
    }
  },
  "additionalProperties": false,
  "required": ["dashboardId"]
}
```

### 12\. `describe_global` — list all accessible Salesforce objects

List the sObjects available in this org (same as REST API `GET /sobjects`). Use this tool to discover which objects exist before calling `describe_sobject` or `run_soql_query`. This tool is read-only and returns object names and URLs, not record data.

**Params:**

- `If-Modified-Since` (optional) — returns the object list only if object metadata changed after the given date and time
- `If-Unmodified-Since` (optional) — returns the object list only if object metadata hasn't changed after the given date and time

Input schema:

```json
{
  "type": "object",
  "properties": {
    "If-Modified-Since": {
      "type": "string",
      "description": "An optional header specifying a date and time. The request returns records that have been modified after that date and time. The format is EEE, dd MMM yyyy HH:mm:ss z. For example: If-Modified-Since: Mon, 30 Nov 2020 08:34:54 MST.",
      "metadata": {
        "fullyQualifiedName": "GET.describeGlobal.query_parameter.If-Modified-Since"
      }
    },
    "If-Unmodified-Since": {
      "type": "string",
      "description": "An optional header specifying a date and time. The request returns records that have not been modified after that date and time. The format is EEE, dd MMM yyyy HH:mm:ss z. For example: If-Unmodified-Since: Mon, 30 Nov 2020 08:34:54 MST.",
      "metadata": {
        "fullyQualifiedName": "GET.describeGlobal.query_parameter.If-Unmodified-Since"
      }
    }
  },
  "additionalProperties": false
}
```

### 13\. `describe_sobject` — describe fields and relationships for a specific object

Describe one sObject: its fields, types, relationships, and create and update constraints (same as REST API `GET /sobjects/{sObject}/describe`). Pass the object API name, for example `Account` or `Report`. Use this tool before `run_soql_query` so you select only valid scalar fields. This tool is read-only.

**Params:**

- `sObject` (required) — the API name of the object, for example `Account`
- `If-Modified-Since` (optional)
- `If-Unmodified-Since` (optional)

Input schema:

```json
{
  "type": "object",
  "properties": {
    "sObject": {
      "type": "string",
      "description": "The name of the object. For example, Account. A required path parameter.",
      "metadata": {
        "fullyQualifiedName": "GET.describeSObject.path_parameter.sObject"
      }
    },
    "If-Modified-Since": {
      "type": "string",
      "description": "An optional header specifying a date and time. The request returns records that have been modified after that date and time. The format is EEE, dd MMM yyyy HH:mm:ss z. For example: If-Modified-Since: Mon, 30 Nov 2020 08:34:54 MST.",
      "metadata": {
        "fullyQualifiedName": "GET.describeSObject.query_parameter.If-Modified-Since"
      }
    },
    "If-Unmodified-Since": {
      "type": "string",
      "description": "An optional header specifying a date and time. The request returns records that have not been modified after that date and time. The format is EEE, dd MMM yyyy HH:mm:ss z. For example: If-Unmodified-Since: Mon, 30 Nov 2020 08:34:54 MST.",
      "metadata": {
        "fullyQualifiedName": "GET.describeSObject.query_parameter.If-Unmodified-Since"
      }
    }
  },
  "additionalProperties": false,
  "required": ["sObject"]
}
```

### 14\. `update_filter` — update a saved report's filter metadata and preview the results

Update a saved report's filter metadata, re-run the report, and return a preview of the results. This tool modifies report metadata to generate the updated output, but doesn't permanently save the filter changes without explicit user confirmation. It ignores the optional `question` parameter and runs the report through the same query path as `query_report`. Pass `format=csv` for CSV. If you omit `format`, the response is the `factMap` JSON result.

**Params:**

- `reportId` (required)
- `question` (optional) — natural-language question to update report filters
- `format` (optional) — pass `csv` for CSV results

Input schema:

```json
{
  "type": "object",
  "properties": {
    "reportId": {
      "type": "string",
      "description": "The ID of the report to update filters for",
      "metadata": {
        "fullyQualifiedName": "GET.updateFilter.path_parameter.reportId"
      }
    },
    "format": {
      "type": "string",
      "description": "Output format - use 'csv' to get CSV results (same as REST API Accept: text/csv)",
      "metadata": {
        "fullyQualifiedName": "GET.updateFilter.query_parameter.format"
      }
    },
    "question": {
      "type": "string",
      "description": "Natural language question to update report filters",
      "metadata": {
        "fullyQualifiedName": "GET.updateFilter.query_parameter.question"
      }
    }
  },
  "additionalProperties": false,
  "required": ["reportId"]
}
```

### 15\. `create_report` — create and save a new report

Create a new saved report (same as REST API `POST /analytics/reports`). Optionally pass `cloneId` to clone from an existing report.

**Important:** This tool changes the connected org, and the change isn't automatically reversible. Before you call this tool, confirm the exact target and change with the user. Call this tool only after the user explicitly confirms the specific records or definitions affected, and never for broad, ambiguous, or bulk requests.

**Params:**

- `cloneId` (optional) — report ID to clone from
- `reportMetadata` (optional) — report definition object with sub-fields `detailColumns`, `folderId`, `groupingsAcross`, `groupingsDown`, `name`, `reportFilters`, `reportFormat` (required when creating a new report), and `reportType`
- `attributes` (optional)
- `reportExtendedMetadata` (optional)
- `reportTypeMetadata` (optional)

Input schema:

```json
{
  "type": "object",
  "properties": {
    "cloneId": {
      "type": "string",
      "description": "Optional report ID to clone from (same as REST API cloneId parameter)",
      "metadata": {
        "fullyQualifiedName": "POST.createReport.query_parameter.cloneId"
      }
    },
    "attributes": {
      "type": "object",
      "description": "ApiReportRunResultAttributes - result attributes (same as REST API)",
      "metadata": {
        "fullyQualifiedName": "POST.createReport.body.attributes"
      }
    },
    "reportExtendedMetadata": {
      "type": "object",
      "description": "ApiReportExtendedMetadata - extended metadata (same as REST API)",
      "metadata": {
        "fullyQualifiedName": "POST.createReport.body.reportExtendedMetadata"
      }
    },
    "reportMetadata": {
      "type": "object",
      "description": "Report definition (subset of REST API ApiReportMetadata.reportMetadata). Field names match the REST API exactly, so the same body works against POST /analytics/reports.",
      "properties": {
        "detailColumns": {
          "type": "array",
          "description": "Field API names to show as report columns (e.g. ACCOUNT.NAME, ACCOUNT.TYPE). If omitted, Salesforce uses the report type's default columns.",
          "items": {
            "type": "string"
          }
        },
        "folderId": {
          "type": "string",
          "description": "ID of the folder to save the report in. Defaults to the running user's private reports folder."
        },
        "groupingsAcross": {
          "type": "array",
          "description": "Column groupings (the fields grouped across the columns). Used by MATRIX format.",
          "items": {
            "type": "object",
            "description": "A report grouping (maps to REST API ApiDimensionColumn).",
            "properties": {
              "dateGranularity": {
                "type": "string",
                "description": "For date/time grouping fields, the bucket size, e.g. Day, Week, Month, Quarter, Year. Omit for non-date groupings."
              },
              "name": {
                "type": "string",
                "description": "Field API name to group by."
              },
              "sortOrder": {
                "type": "string",
                "description": "Sort order for the grouping (Asc or Desc)."
              }
            }
          }
        },
        "groupingsDown": {
          "type": "array",
          "description": "Row groupings (the fields the report is grouped by down the rows). Used by SUMMARY and MATRIX formats.",
          "items": {}
        },
        "name": {
          "type": "string",
          "description": "Display name/title of the report."
        },
        "reportFilters": {
          "type": "array",
          "description": "Field filters applied to the report.",
          "items": {
            "type": "object",
            "description": "A single field filter on a report (maps to REST API ApiFilterInfo).",
            "properties": {
              "column": {
                "type": "string",
                "description": "Field API name to filter on (e.g. ACCOUNT.INDUSTRY)."
              },
              "operator": {
                "type": "string",
                "description": "Filter operator, e.g. equals, notEqual, lessThan, greaterThan, contains, startsWith."
              },
              "value": {
                "type": "string",
                "description": "Value to compare against."
              }
            }
          }
        },
        "reportFormat": {
          "type": "string",
          "description": "Report format. REQUIRED when creating a new report. Must be one of the uppercase values TABULAR, SUMMARY, MATRIX, MULTI_BLOCK (TABULAR is the simple flat list and the usual default)."
        },
        "reportType": {
          "type": "object",
          "description": "Identifies the report type a report is built on.",
          "properties": {
            "label": {
              "type": "string",
              "description": "Optional display label of the report type."
            },
            "type": {
              "type": "string",
              "description": "The report-type API name (NOT the object name). For standard objects this differs from the object name, e.g. AccountList, ContactList, CaseList, LeadList, Opportunity. Use the get_report_types tool to discover valid report-type API names."
            }
          }
        }
      },
      "metadata": {
        "fullyQualifiedName": "POST.createReport.body.reportMetadata"
      }
    },
    "reportTypeMetadata": {
      "type": "object",
      "description": "ApiReportTypeMetadata - report type metadata (same as REST API)",
      "metadata": {
        "fullyQualifiedName": "POST.createReport.body.reportTypeMetadata"
      }
    }
  },
  "additionalProperties": false
}
```

### 16\. `update_report` — modify a saved report's definition

Update a saved report's metadata, such as its name or filters (same as REST API `PATCH /analytics/reports/{reportId}`).

**Important:** This tool changes the connected org, and the change isn't automatically reversible. Before you call this tool, confirm the exact target and change with the user. Call this tool only after the user explicitly confirms the specific records or definitions affected, and never for broad, ambiguous, or bulk requests.

**Params:**

- `reportId` (required)
- `format` (optional) — `csv` or `json`
- `reportMetadata` (optional) — updated definition with sub-fields `detailColumns`, `folderId`, `groupingsAcross`, `groupingsDown`, `name`, `reportFilters`, `reportFormat`, `reportType`
- `attributes` (optional)
- `reportExtendedMetadata` (optional)
- `reportTypeMetadata` (optional)

Input schema:

```json
{
  "type": "object",
  "properties": {
    "reportId": {
      "type": "string",
      "description": "The ID of the report to run",
      "metadata": {
        "fullyQualifiedName": "PATCH.updateReport.path_parameter.reportId"
      }
    },
    "format": {
      "type": "string",
      "description": "Output format. Defaults to 'csv' (csvContent string plus column metadata). Pass 'json' to get the full factMap JSON response instead.",
      "metadata": {
        "fullyQualifiedName": "PATCH.updateReport.query_parameter.format"
      }
    },
    "attributes": {
      "type": "object",
      "description": "ApiReportRunResultAttributes - result attributes (same as REST API)",
      "metadata": {
        "fullyQualifiedName": "PATCH.updateReport.body.attributes"
      }
    },
    "reportExtendedMetadata": {
      "type": "object",
      "description": "ApiReportExtendedMetadata - extended metadata (same as REST API)",
      "metadata": {
        "fullyQualifiedName": "PATCH.updateReport.body.reportExtendedMetadata"
      }
    },
    "reportMetadata": {
      "type": "object",
      "description": "Report definition (subset of REST API ApiReportMetadata.reportMetadata). Field names match the REST API exactly, so the same body works against POST /analytics/reports.",
      "properties": {
        "detailColumns": {
          "type": "array",
          "description": "Field API names to show as report columns (e.g. ACCOUNT.NAME, ACCOUNT.TYPE). If omitted, Salesforce uses the report type's default columns.",
          "items": {
            "type": "string"
          }
        },
        "folderId": {
          "type": "string",
          "description": "ID of the folder to save the report in. Defaults to the running user's private reports folder."
        },
        "groupingsAcross": {
          "type": "array",
          "description": "Column groupings (the fields grouped across the columns). Used by MATRIX format.",
          "items": {
            "type": "object",
            "description": "A report grouping (maps to REST API ApiDimensionColumn).",
            "properties": {
              "dateGranularity": {
                "type": "string",
                "description": "For date/time grouping fields, the bucket size, e.g. Day, Week, Month, Quarter, Year. Omit for non-date groupings."
              },
              "name": {
                "type": "string",
                "description": "Field API name to group by."
              },
              "sortOrder": {
                "type": "string",
                "description": "Sort order for the grouping (Asc or Desc)."
              }
            }
          }
        },
        "groupingsDown": {
          "type": "array",
          "description": "Row groupings (the fields the report is grouped by down the rows). Used by SUMMARY and MATRIX formats.",
          "items": {}
        },
        "name": {
          "type": "string",
          "description": "Display name/title of the report."
        },
        "reportFilters": {
          "type": "array",
          "description": "Field filters applied to the report.",
          "items": {
            "type": "object",
            "description": "A single field filter on a report (maps to REST API ApiFilterInfo).",
            "properties": {
              "column": {
                "type": "string",
                "description": "Field API name to filter on (e.g. ACCOUNT.INDUSTRY)."
              },
              "operator": {
                "type": "string",
                "description": "Filter operator, e.g. equals, notEqual, lessThan, greaterThan, contains, startsWith."
              },
              "value": {
                "type": "string",
                "description": "Value to compare against."
              }
            }
          }
        },
        "reportFormat": {
          "type": "string",
          "description": "Report format. REQUIRED when creating a new report. Must be one of the uppercase values TABULAR, SUMMARY, MATRIX, MULTI_BLOCK (TABULAR is the simple flat list and the usual default)."
        },
        "reportType": {
          "type": "object",
          "description": "Identifies the report type a report is built on.",
          "properties": {
            "label": {
              "type": "string",
              "description": "Optional display label of the report type."
            },
            "type": {
              "type": "string",
              "description": "The report-type API name (NOT the object name). For standard objects this differs from the object name, e.g. AccountList, ContactList, CaseList, LeadList, Opportunity. Use the get_report_types tool to discover valid report-type API names."
            }
          }
        }
      },
      "metadata": {
        "fullyQualifiedName": "PATCH.updateReport.body.reportMetadata"
      }
    },
    "reportTypeMetadata": {
      "type": "object",
      "description": "ApiReportTypeMetadata - report type metadata (same as REST API)",
      "metadata": {
        "fullyQualifiedName": "PATCH.updateReport.body.reportTypeMetadata"
      }
    }
  },
  "additionalProperties": false,
  "required": ["reportId"]
}
```

### 17\. `delete_report` — permanently delete a saved report

Delete a saved report (same as REST API `DELETE /analytics/reports/{reportId}`). Deleting a report is permanent. Confirm the specific report ID with the user, and delete only the reports the user explicitly names.

**Important:** This tool changes the connected org, and the change isn't automatically reversible. Before you call this tool, confirm the exact target and change with the user. Call this tool only after the user explicitly confirms the specific records or definitions affected, and never for broad, ambiguous, or bulk requests.

**Params:**

- `reportId` (required)
- `format` (optional) — `csv` or `json`

Input schema:

```json
{
  "type": "object",
  "properties": {
    "reportId": {
      "type": "string",
      "description": "The ID of the report to run",
      "metadata": {
        "fullyQualifiedName": "DELETE.deleteReport.path_parameter.reportId"
      }
    },
    "format": {
      "type": "string",
      "description": "Output format. Defaults to 'csv' (csvContent string plus column metadata). Pass 'json' to get the full factMap JSON response instead.",
      "metadata": {
        "fullyQualifiedName": "DELETE.deleteReport.query_parameter.format"
      }
    }
  },
  "additionalProperties": false,
  "required": ["reportId"]
}
```

### 18\. `create_report_type` — create a new custom report type live in the org

Create a custom report type live in the connected org. This tool is the preferred way to create a custom report type. It takes effect immediately in the org through the Analytics Connect API, with no separate metadata deploy step. Use this tool instead of authoring a `.reportType` metadata source file and deploying it. Don't hand-write report-type metadata when this tool is available. Requires the Manage Custom Report Types permission.

All of these fields are required: `apiName` (unique developer name), `label`, `description`, `category`, `isDeployed` (true or false), and `objects`. The `category` value must be a lowercase API value, such as `accounts`, `opportunities`, `cases`, `leads`, `products`, `admin`, or `other` (not a UI label, such as 'Other Reports'). These category values are examples, not the full set. The `objects` value must start with the base object that uses `joinType` 'root' (lowercase). For example: `objects: [{ crtObjectName: 'Account', joinType: 'root' }]`. Here, `crtObjectName` is the sObject API name. After the root object, additional objects use `joinType` 'inner' or 'outer'. Setting `isDeployed` to false still creates the report type immediately, but leaves it in development so users cannot build reports from it until it is deployed.

**Important:** This tool changes the connected org, and the change isn't automatically reversible. Before you call this tool, confirm the exact target and change with the user. Call this tool only after the user explicitly confirms the specific records or definitions affected, and never for broad, ambiguous, or bulk requests.

**Params:**

- `apiName` (required) — unique developer name
- `label` (required) — display label
- `description` (required)
- `category` (required) — lowercase API value; valid values are `accounts`, `opportunities`, `forecasts`, `cases`, `leads`, `campaigns`, `activities`, `busop`, `products`, `admin`, `territory`, `other`, `content`, `usage_entitlement`, `wdc`, `calibration`, `territory2`, `quotes`, `individual`, `employee`, `data_cloud`, `commerce`, `flow`, `semantic_model`; don't use UI labels like "Other Reports"
- `isDeployed` (required) — true to make it visible to users
- `objects` (required) — array starting with the base object using `joinType` `root`; additional objects use `joinType` `inner` or `outer`, for example `[{ "crtObjectName": "Account", "joinType": "root" }]`

Input schema:

```json
{
  "type": "object",
  "properties": {
    "apiName": {
      "type": "string",
      "description": "REQUIRED. Unique developer/API name for the report type (e.g. My_Accounts_CRT).",
      "metadata": {
        "fullyQualifiedName": "POST.createReportType.body.apiName"
      }
    },
    "category": {
      "type": "string",
      "description": "REQUIRED. The report-type category, as a lowercase API value (NOT the UI label). Valid values are exactly: accounts, opportunities, forecasts, cases, leads, campaigns, activities, busop, products, admin, territory, other, content, usage_entitlement, wdc, calibration, territory2, quotes, individual, employee, data_cloud, commerce, flow, semantic_model. For example use \"other\" (not \"Other Reports\").",
      "metadata": {
        "fullyQualifiedName": "POST.createReportType.body.category"
      }
    },
    "description": {
      "type": "string",
      "description": "REQUIRED. Description of the report type.",
      "metadata": {
        "fullyQualifiedName": "POST.createReportType.body.description"
      }
    },
    "isDeployed": {
      "type": "boolean",
      "description": "REQUIRED. Deployment status — true to deploy the report type (visible to users), false to leave it in development.",
      "metadata": {
        "fullyQualifiedName": "POST.createReportType.body.isDeployed"
      }
    },
    "label": {
      "type": "string",
      "description": "REQUIRED. Display label of the report type.",
      "metadata": {
        "fullyQualifiedName": "POST.createReportType.body.label"
      }
    },
    "objects": {
      "type": "array",
      "description": "REQUIRED. The objects the report type is built on. The first entry MUST be the base object with joinType \"root\", e.g. [{ \"crtObjectName\": \"Account\", \"joinType\": \"root\" }]. Here crtObjectName IS the sObject API name (Account, Case, Custom_Object__c) — unlike a report's reportType which uses a report-type API name.",
      "items": {
        "type": "object",
        "description": "One object in a custom report type's object tree.",
        "properties": {
          "crtObjectId": {
            "type": "string",
            "description": "Internal id of an existing crt object; omit when creating a new report type."
          },
          "crtObjectName": {
            "type": "string",
            "description": "The sObject API name for this object (e.g. Account, Case, My_Object__c)."
          },
          "foreignKeyField": {
            "type": "string",
            "description": "For non-root objects, the foreign-key field relating this object to its parent."
          },
          "joinType": {
            "type": "string",
            "description": "Join type to the parent object, as a lowercase API value. The base/first object must be \"root\"; additional joined objects use \"inner\" or \"outer\" (or \"anti\")."
          }
        }
      },
      "metadata": {
        "fullyQualifiedName": "POST.createReportType.body.objects"
      }
    }
  },
  "additionalProperties": false
}
```

### 19\. `save_report_type_layout` — restrict a custom report type's exposed fields

Replace a custom report type's field layout to restrict which fields it exposes. Pass `layoutSections`, each with a `columns` array. Include only the fields to keep. For each column, pass `crtObjectName` and `columnNameOrId` exactly as returned by `get_report_type_layout`, plus `defaultSelected` (true to add the field to new reports by default). This tool overwrites the existing layout, so include the full set of columns you want to keep, not only the changes. The tool removes any column you omit. Use this tool to trim a freshly created report type that automatically exposes all fields down to a chosen subset. Requires the Manage Custom Report Types permission.

**Important:** This tool changes the connected org, and the change isn't automatically reversible. Before you call this tool, confirm the exact target and change with the user. Call this tool only after the user explicitly confirms the specific records or definitions affected, and never for broad, ambiguous, or bulk requests.

**Params:**

- `reportType` (required) — API name of the report type
- `layoutSections` (optional) — array of sections each with `sectionId`, `sectionLabel`, and a `columns` array; each column accepts `crtObjectName`, `columnNameOrId`, `crtColumnId`, `crtObjectId`, `defaultSelected`, and `displayAsLabel`

Input schema:

```json
{
  "type": "object",
  "properties": {
    "reportType": {
      "type": "string",
      "description": "apiName of the report type",
      "metadata": {
        "fullyQualifiedName": "POST.saveReportTypeLayout.path_parameter.reportType"
      }
    },
    "layoutSections": {
      "type": "array",
      "description": "list of sections included in layout",
      "items": {
        "type": "object",
        "description": "The input metadata for a layout section of a Custom report type",
        "properties": {
          "columns": {
            "type": "array",
            "description": "The list of sObject fields to include in the section",
            "items": {
              "type": "object",
              "description": "The metadata of a field to be included in layout of a Custom report type",
              "properties": {
                "columnNameOrId": {
                  "type": "string",
                  "description": "name or id of the field"
                },
                "crtColumnId": {
                  "type": "string",
                  "description": "id of crt column"
                },
                "crtObjectId": {
                  "type": "string",
                  "description": "id of the crt object to which the field belongs"
                },
                "crtObjectName": {
                  "type": "string",
                  "description": "object name of field or object path of lookup field"
                },
                "defaultSelected": {
                  "type": "boolean",
                  "description": "whether the field will be added by default in report builder"
                },
                "displayAsLabel": {
                  "type": "string",
                  "description": "display text of the field in report builder"
                }
              }
            }
          },
          "sectionId": {
            "type": "string",
            "description": "id of the section"
          },
          "sectionLabel": {
            "type": "string",
            "description": "label of the section"
          }
        }
      },
      "metadata": {
        "fullyQualifiedName": "POST.saveReportTypeLayout.body.layoutSections"
      }
    }
  },
  "additionalProperties": false,
  "required": ["reportType"]
}
```

### 20\. `refresh_dashboard` — asynchronously re-run all dashboard component queries

Refresh the dashboard by asynchronously re-running all component queries (same as REST API `PUT /analytics/dashboards/{dashboardId}`). Returns 201 with a `statusUrl` field. The `statusUrl` field points to the REST status endpoint and is informational only. To poll for completion, call `get_dashboard_status`.

**Important:** Confirm with the user before you refresh. Don't refresh repeatedly to poll for completion.

**Params:**

- `dashboardId` (required)
- `runningUser` (optional) — user ID to render the dashboard as for dynamic or `RUNNING_USER` dashboards; defaults to the current user

Input schema:

```json
{
  "type": "object",
  "properties": {
    "dashboardId": {
      "type": "string",
      "description": "The ID of the dashboard",
      "metadata": {
        "fullyQualifiedName": "PUT.refreshDashboard.path_parameter.dashboardId"
      }
    },
    "runningUser": {
      "type": "string",
      "description": "User ID to render the dashboard as (for dynamic/RUNNING_USER dashboards). Defaults to the current user.",
      "metadata": {
        "fullyQualifiedName": "PUT.refreshDashboard.query_parameter.runningUser"
      }
    }
  },
  "additionalProperties": false,
  "required": ["dashboardId"]
}
```

## Understand How Security Works

Every Salesforce MCP Server transaction runs as the authenticated user, through the agent that you registered in the Headless Toolkit App. Object permissions (CRUD), field-level security (FLS), sharing rules, profile permissions, and permission sets all apply. If you can't perform an action in Salesforce, your agent can't perform it through the MCP server. The audit trail attributes every action to you.

The Reports MCP Server follows the same practices that apply across all Salesforce Hosted MCP servers. For full guidance, see [Security Best Practices](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/security-best-practices.html) and [General Best Practices](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/general-best-practices.html).

The `delete_report` tool permanently deletes data in Salesforce. Always confirm with the user before you run it.

## Related Resources

- [Standard MCP Servers Reference](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/servers-reference.html)
- [Reports MCP Server (Beta)](https://help.salesforce.com/s/articleView?id=analytics.reports_mcp_overview.htm)
