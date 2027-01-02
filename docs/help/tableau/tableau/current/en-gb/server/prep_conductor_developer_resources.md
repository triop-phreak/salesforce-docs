---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 31329585879a2207c8e823ab9f5168d6b0264abb9ee3b5011e5b3f8355ac2d8e
title: Developer Resources - REST APIs
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/prep_conductor_developer_resources.md
canonical_url: https://help.tableau.com/current/server/en-gb/prep_conductor_developer_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1f5d340366d73f672a691586a0293eca016d825c070db63190c3e7ebc1e029be
description: Use Tableau Server REST APIs to automate flow management and integration.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Skip to main content](#main-content)

# Developer Resources - REST APIs

Use Tableau Server REST APIs to automate and seamlessly integrate Tableau into your existing workflows. Tableau Server REST API gives you programmatic access to work with your content, users, sites and now flows. Manage provisioning, permissions and publishing on Tableau Server or Tableau Cloud via HTTP. The REST API gives you access to the functionality behind the data sources, projects, workbooks, site users, sites and flows. You can use this access to create custom applications or to script interactions with server resources.

Tableau REST API supports the following flow functionality:

New flow endpoints have been added to support publishing flows, scheduling flows, running flows on demand, managing permissions, downloading flows and such. For a full list of all the new REST API endpoints for flows, see [Flow Methods](https://help.tableau.com/current/api/rest_api/en-gb/REST/rest_api_ref_flow.htm).

In addition, [existing endpoints](https://help.tableau.com/current/api/rest_api/en-gb/REST/rest_api_ref.htm) have been updated to support flow functionality such as Creating New Schedules for Flows, Creating new sites, updating existing sites and managing default permissions.

**Note**: The Data Management licence is required when using REST API to run flows.