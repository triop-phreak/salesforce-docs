---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1477fc877cc84ce5e0b4f729c1dd91b747bf2b3dab8738c63fcbeb5993d817d2
title: Tableau Studio API Reference
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/studio-api-ref/index.md
canonical_url: https://help.tableau.com/current/api/studio-api-ref/en-us/index.html
source_site: help.tableau.com
content_type: documentation
content_hash: a634b0e57deae8c3ac4cd659b08f6979d723ee72e52c0c1ab2cb85507de1bfb7
description: Documentation for the Tableau Studio API Reference
---
  

### Overview

The External Client API provides programmatic access to Tableau Desktop authoring actions. Its operations are mirrored in and called by desktop authoring tools in [Tableau MCP![(opens in new window)](https://help.tableau.com/current/api/studio-api-ref/en-us/assets/external-link.svg)](https://tableau.github.io/tableau-mcp/docs/intro)

.

### In this guide

This guide offers the [API Reference](https://help.tableau.com/current/api/studio-api-ref/en-us/reference/index.html) and [Troubleshooting](https://help.tableau.com/current/api/studio-api-ref/en-us/docs/troubleshooting.html).

The categories of operations in this API are:

- [Application](https://help.tableau.com/current/api/studio-api-ref/en-us/reference/index.html#tag/Application)
- [Dashboards](https://help.tableau.com/current/api/studio-api-ref/en-us/reference/index.html#tag/Dashboards)
- [Datasources](https://help.tableau.com/current/api/studio-api-ref/en-us/reference/index.html#tag/Datasources)
- [Operations](https://help.tableau.com/current/api/studio-api-ref/en-us/reference/index.html#tag/Operations)
- [Service](https://help.tableau.com/current/api/studio-api-ref/en-us/reference/index.html#tag/Service)
- [Storyboards](https://help.tableau.com/current/api/studio-api-ref/en-us/reference/index.html#tag/Storyboards)
- [Workbook](https://help.tableau.com/current/api/studio-api-ref/en-us/reference/index.html#tag/Workbook)
- [Worksheets](https://help.tableau.com/current/api/studio-api-ref/en-us/reference/index.html#tag/Worksheets)

### Helper script

You can download an example [`call-studio-api.py` helper script](https://help.tableau.com/current/api/studio-api-ref/en-us/assets/samples/call-studio-api.py). Usage is covered in the [Tableau Studio Developer Guide![(opens in new window)](https://help.tableau.com/current/api/studio-api-ref/en-us/assets/external-link.svg)](https://help.tableau.com/v0.0/api/studio-dev-guide/en-us/index.html) .

This script gets the `baseUrl` and `token` required for a REST call to the API and simplifies making a call, For instance, to get the open workbook you would use:

```
python call-studio-api.py GET v0/workbook
```

#### Additional Resources

- [Tableau Developer Documentation](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api.htm)
- [Tableau Community](https://community.tableau.com)