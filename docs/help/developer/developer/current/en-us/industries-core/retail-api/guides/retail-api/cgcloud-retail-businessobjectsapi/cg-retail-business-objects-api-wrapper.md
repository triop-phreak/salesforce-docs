---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed8c1c24013e32f546bc0c51c0158626c5b534fec2890351fbfd15ef3fcc87e9
title: Business Objects API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-retail-businessobjectsapi/cg-retail-business-objects-api-wrapper.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-retail-business-objects-api-wrapper.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 106234bd4a1c32b7ab43bbcaec51a3ffe0211140fae76a04738ac758e2306052
products:
  - Consumer Goods
---

# Business Objects API

Business Object API is a feature designed to facilitate integrations of external systems and processes with TPM related SObjects.

SObjects are complex in nature as they require specific attributes and processes to be executed when manipulating them to ensure data is consistent and correctly calculated. Business Object API acts as a middle layer transforming simplified payloads into the required SObject records.

Business Object API features are:

-   Same behavior when used from within Salesforce LWC components and API
-   Supports up to 10000 records per transaction
-   Input payload validation through Schema validation
-   Extensive configurability and extension capabilities through point & click customization and APEX class plugins
-   Transactional integrity
-   Out of the box operations logging and traceability

## Installing Base Business Object API Configurations

In order to install base Business Object API configurations in an org for a Sales Organization, execute the following APEX snippet:

```
cgcloud.TPMSetupData.setupBOApi('<sales org>');
```

You can track the install progress through the related Batch Run Status record.

## Process Overview

When a Business Object API request is received, the following steps are executed in order to process the request for each input:

1.  Spawn a Queueable job for each input record.
2.  Input validation: Based on the workflow configuration records, the received input is validated against the expected schema. If the validation fails, an error is emitted and the process stops
3.  Transformation phase: At this point, all the Workflow Steps defined for the Workflow start executing in the defined order:

    1.  For each Workflow Step:

        1.  Find entities to be sent as input to the workflow step
        2.  Execute the Workflow Step for each found input: The workflow step APEX class will be executed for each input
    2.  After all Workflow Steps are executed, the output object is completed
4.  Business Logic Save: The generated output object is passed to the relevant Business Logic save function. This will generate all the required SObject DML operations
5.  Database Commit: After all the Steps are executed, data is committed to the Database

If the system detects any DML Row Lock exception during steps 3, 4 or 5, the operation will be retried.

All Business Object API requests are logged into the Business Object API Transaction Log SObject for traceability.

-   **[Process Configuration Settings](https://developer.salesforce.com/docs/industries/retail-api/cgcloud-retail-businessobjectsapi/cg-retail-process-overview.md)**  


    When executing BO API process, the system reads the following configuration values from System Setting Custom setting in order to define it’s behavior.

-   **[Configuration Entities](https://developer.salesforce.com/docs/industries/retail-api/cgcloud-retail-businessobjectsapi/cg-retail-configuration-entities.md)**  


    Business Object API records contains Workflows and Output Entities.

-   **[Implementing Workflow Steps](https://developer.salesforce.com/docs/industries/retail-api/cgcloud-retail-businessobjectsapi/cg-retail-implementing-workflow-steps.md)**  


    Workflow Steps are implemented as APEX classes that are used in implementing the System.Callable interface.

-   **[Promotion Business Object API](https://developer.salesforce.com/docs/industries/retail-api/cgcloud-retail-businessobjectsapi/cg-tpm-promotion-business-object-api-wrapper.md)**  


    This section describes the base configuration provided for the Promotion Business Object.


