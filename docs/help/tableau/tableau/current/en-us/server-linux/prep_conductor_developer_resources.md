---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 542b97b8f17bd28231ac31f561b178e8fcf6e5b1f5b0c0b1f90cf11a4ad95d49
title: Developer Resources - REST APIs
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/prep_conductor_developer_resources.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/prep_conductor_developer_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2a22bbaa2599c8fbb72664e02046f10e340a2fff57fe79080ead7d52da6281f8
description: Use Tableau Server REST APIs to automate flow management and integration.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Skip to main content](#main-content)

# Developer Resources - REST APIs

Use Tableau Server REST APIs to automate and seamlessly integrate Tableau into your existing workflows. Tableau Server REST API gives you programmatic access to work with your content, users, sites, and now flows. Manage provisioning, permissions, and publishing on Tableau Server or Tableau Cloud via HTTP. The REST API gives you access to the functionality behind the data sources, projects, workbooks, site users, sites, and flows. You can use this access to create custom applications or to script interactions with server resources.

Tableau REST API supports the following flow functionality:

New flow endpoints have been added to support publishing flows, scheduling flows, running flows on demand, managing permissions, downloading flows and such. For a full list of all the new REST API endpoints for flows, see [Flow Methods](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm).

In addition, [existing endpoints](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm) have been updated to support flow functionality such as Creating New Schedules for Flows, Creating new sites, updating existing sites, and managing default permissions.

**Note**: The Data Management license is required when using REST API to run flows.