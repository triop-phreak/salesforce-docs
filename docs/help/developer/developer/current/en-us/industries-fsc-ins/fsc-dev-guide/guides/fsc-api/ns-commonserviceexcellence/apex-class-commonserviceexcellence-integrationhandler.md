---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73af7250352cf00abecaadb098d0d5988c26e4c5bf8f8b0703c0575c5442bbf6
title: IntegrationHandler Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-commonserviceexcellence/apex-class-commonserviceexcellence-integrationhandler.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-class-commonserviceexcellence-integrationhandler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44e53c31e8e5777cbd66455249004862686cc2e9e923c4aed43604895fd75ad9
products:
  - Financial Services
---

# IntegrationHandler Class

Use the callable IntegrationHandler class to fetch financial transaction data.

## Namespace

[commonserviceexcellence](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-namespace-commonserviceexcellence.md)

## Usage

The ServiceExcellenceAlertCard and ServiceExcellenceGenericAlertCard have Integration Procedure data sources that call the IntegrationHandler class. These FlexCards display information about financial accounts.

All of the IntegrationHandler methods reference an Integration Definition configured in Setup. Some methods reference the **Fetch Real Time Financial Account Info** preference in Setup.

-   **[IntegrationHandler Methods](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-commonserviceexcellence-integrationhandler-methods.md)**  


