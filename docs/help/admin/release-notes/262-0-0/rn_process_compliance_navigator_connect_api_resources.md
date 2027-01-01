---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 244d4a498aa85d9a9fba838b2854bef31ab202f139df1cb73d9412c4f1c71e95
title: New Connect REST APIs for Process Compliance Navigator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_process_compliance_navigator_connect_api_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_process_compliance_navigator_connect_api_resources.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c779d2ee558a23b5bcb87e8408d33b9f3eb50e077b5cf103562f743c7023c2c
description: Identify how changes to regulation and compliance policy clauses affect your compliance framework by performing asynchronous bulk impact analysis and retrieving job results.
products:
  - Cross Cloud
release: "262"
---
# New Connect REST APIs for Process Compliance Navigator

Identify how changes to regulation and compliance policy clauses affect your compliance framework by performing asynchronous bulk impact analysis and retrieving job results.

Start an asynchronous bulk impact analysis job for a regulation or policy version and the associated clause versions

Make a POST request to the `/connect/compliance/impact-analysis` resource.

New request body: Bulk Impact Analysis Async Input

New response body: Bulk Impact Analysis Async Response

Get the bulk impact analysis job results for a source record

Make a GET request to the `/connect/compliance/impact-analysis/sourceRecordId` resource.

New response body: Impact Analysis Job Status

#### See Also

- [_Process Compliance Navigator Business API_: Impact Analysis (POST)](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/process_compliance_navigator/business_apis/resources/connect_resources_compliance_impact_analysis.htm)
- [_Process Compliance Navigator Business API_: Impact Analysis Job Status (GET)](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/process_compliance_navigator/business_apis/resources/connect_resources_impact_analysis.htm)