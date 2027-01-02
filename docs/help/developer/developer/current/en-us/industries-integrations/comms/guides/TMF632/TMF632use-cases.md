---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7731e682733e32e274cb4cfd4bb9b49594ff01f9b6a9411d3a01f754a77b5feb
title: Overview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF632/TMF632use-cases.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMF632use-cases.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d833384fc550eba2580684b8f554deff203576220d7e5380bdcfb9174fe412e2
products:
  - Communications
---
# Overview

- The TMF632 API provides a standardized mechanism for party management, such as creation, update, retrieval, and deletion of parties (individual and organization).
- Using TMF632 API for individuals you can perform the following operations.
  - Retrieve the list of individual parties from the system
  - Get the individual party details
  - Create an individual party
  - Update an existing individual party
  - Delete an existing individual party
- Using TMF632 API for organizations you can perform the following operations.
  - Retrieve the list of organization parties from the system
  - Get the organization party details
  - Create an organization party
  - Update an existing organization party
  - Delete an existing organization party

In general, consider the following use cases based on the operation you want to perform.

- [Use Cases for Individual](https://developer.salesforce.com/docs/industries/communications/guide/use-cases-for-individual.md)
- [Use Cases for Organization](https://developer.salesforce.com/docs/industries/communications/guide/use-cases-for-organization.md)

**important:** Starting from the Winter ’27 release, only the Direct Access option is supported for this API.

## Assumptions

It is assumed that you have completed the following.

- [Enabling Access to Industry APIs](https://help.salesforce.com/s/articleView?id=sf.access_industry_api.htm&type=5)
- Ensuring that the required licenses are enabled. See [TMF632 v5 Party Management API](https://developer.salesforce.com/docs/industries/communications/guide/TMF632.md).

**NOTE:**

- For mandatory fields and resource mappings, see [TMF632 v5 Resource Mappings](https://developer.salesforce.com/docs/industries/communications/Resource_mappings/tmf632_resource_mapping.md).
