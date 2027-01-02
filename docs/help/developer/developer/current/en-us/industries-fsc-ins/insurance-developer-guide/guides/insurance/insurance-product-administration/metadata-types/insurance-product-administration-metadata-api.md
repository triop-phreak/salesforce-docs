---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40008ebfb3cf262c7ae428bbce1ae06f7ce21780a94c14fcbd15f959fef79ba6
title: Flow for Insurance Product Administration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-product-administration/metadata-types/insurance-product-administration-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-product-administration-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 299cc3a5ddbfe5c51894ae9b007e9fd2167081118f48732109576fa54bd7258c
products:
  - Insurance
---

# Flow for Insurance Product Administration

Represents the metadata associated with a flow. Use Flow to create an application that takes users through a series of pages to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Insurance Product Administration exposes additional actionType values for the FlowActionCall Metadata type.

### actionType

-   **Field Type**: InvocableActionType (enumeration of type string)
-   **Description**: Required.

    The action type. Additional valid values only for Insurance Product Administration include:

    -   `invokeUnderwritingRules`—Invoke the underwriting rules for different insurance records during the run time.

