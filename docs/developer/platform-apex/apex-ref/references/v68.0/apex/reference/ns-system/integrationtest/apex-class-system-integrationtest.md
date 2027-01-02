---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09ffc6b826c97664750a47f1b974fc450c96dcaf1705601245e42f10076ace47
title: IntegrationTest Class (Developer Preview)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/integrationtest/apex-class-system-integrationtest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-integrationtest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab9b657aa13eee2325237496644ea1e11edf7cff0368452c61ba730a93976708
products:
  - Salesforce Platform
---

# IntegrationTest Class (Developer Preview)

Contains the `commitTestOnly()` method that can be called from an `@IntegrationMethod` to commit data mid-transaction so that it’s visible to service threads such as Agentforce and Data 360.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

**note:** The Apex Integration Tests feature is available as a developer preview in scratch orgs in Summer ’26 (API version 67.0). The feature isn’t generally available unless or until Salesforce announces its general availability in documentation or in press releases or public statements. All commands, parameters, and other features are subject to change or deprecation at any time, with or without notice. Don't implement functionality developed with these commands or tools in your production package.

-   **[IntegrationTest Methods](#integrationtest-methods)**  


## IntegrationTest Methods

The following are methods for `IntegrationTest`.

-   **[commitTestOnly()(Developer Preview)](#committestonlydeveloper-preview)**  


    Commits data to the database mid-transaction so it’s visible to service threads such as Agentforce and Data 360. It resets the uncommitted work checkpoint and mixed DML tracking for the new transaction boundary. The method can only be called from an `@IntegrationTest` method.


### `commitTestOnly()(Developer Preview)`

Commits data to the database mid-transaction so it’s visible to service threads such as Agentforce and Data 360. It resets the uncommitted work checkpoint and mixed DML tracking for the new transaction boundary. The method can only be called from an `@IntegrationTest` method.

**note:** The Apex Integration Tests feature is available as a developer preview in scratch orgs as of Summer ’26 (API version 67.0). The feature isn’t generally available unless or until Salesforce announces its general availability in documentation or in press releases or public statements. All commands, parameters, and other features are subject to change or deprecation at any time, with or without notice. Don't implement functionality developed with these commands or tools in your production package.

#### Signature

`public static void commitTestOnly()`



#### Return Value

Type: void

#### Usage

When you call `IntegrationTest.commitTestOnly()`, active savepoints created with `Database.setSavepoint()` are committed and released. Records locked with the `FOR UPDATE` SOQL clause are also released.

**See Also**  


-   [*Apex Developer Guide*: Apex Integration Tests for Agentforce and Data 360 Services (Developer Preview)](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-integration-testing.html)

