---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cfa29fad251c6d50320b65beeb2293854b47ec94ddccf41a7a6c83ba426865c8
title: Simulation Context Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/requests/connect-requests-simulation-context-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-simulation-context-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 874bf096e258d7c294487a14d5d9b95d38849cc5926a97051c10413372b80b28
products:
  - Industry Solutions
---

# Simulation Context Input

Input representation of context details for simulation.

## Properties

| Name                | Type   | Description                 | Required or Optional | Available Version |
| ------------------- | ------ | --------------------------- | -------------------- | ----------------- |
| `context​MappingId` | String | ID of the context mapping.  | Optional             | 62.0              |
| `name`              | String | Name of the input context.  | Required             | 58.0              |
| `value`             | Object | Value of the input context. | Required             | 58.0              |
