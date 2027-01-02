---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a18da63d27fc385bc6b3bec5e17ff08dfd8e0254d4ed44ad414e979b8d593198
title: Manufacturing Cloud Metadata API Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/mfg-metadata-api-parent.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-metadata-api-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebcd07d8200bcdae7923f85d593fe38cccafe0f13d5173aaffb23892b02f17c0
products:
  - Manufacturing
---

# Manufacturing Cloud Metadata API Types

Metadata API enables you to access some types and feature settings that you can customize in the user interface.

For more information about Metadata API and to find a complete reference of existing metadata types, see [Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/).

The following list links to Metadata API types used in Manufacturing Cloud.

-   [AccountForecastSettings](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-accountforecastsettings-metadata-api.md)

    Represents settings that define the generation of account forecasts and their display on the account’s record page. These settings also define the periods during which the account forecast values can be edited and the formula definitions for account forecast calculations.

-   [AcctMgrTargetSettings](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-acctmgrtargetsettings-metadata-api.md)

    Represents the settings of account manager targets. These settings define the distribution frequency, the hierarchy of team members for assignments, and the default price book of account manager targets. This type also displays the record usage details by account manager targets in your Salesforce org.

-   [ActionableEventOrchDef](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-actionableeventorchdef-metadata-api.md)

    Represents the definition of an actionable event orchestration so that the records can be migrated from one org to another.

-   [ActionableEventTypeDef](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-actionableeventtypedef-metadata-api.md)

    Represents the definition of an actionable event type so that the records can be migrated from one org to another.

-   [AdvAccountForecastSet](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_advaccountforecastset.htm)

    Represents the forecast sets that define the forecast configurations for each business unit or different groups of accounts. With separate forecast sets at account or business unit level, you can focus on account-specific data and manage configuration updates for one business unit without impacting any other business unit’s data.

-   [Flow](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_visual_workflow.htm)

    Represents the metadata associated with a flow, including its structure, logic, and run-time behavior.

    -   [Flow for Manufacturing Cloud](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-flow-metadata-api.md)

        Manufacturing Cloud exposes additional actionType values for the FlowActionCall Metadata type.

-   [MfgProgramTemplate](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_mfgprogramtemplate.htm)

    Represents a definition of a program to create a program-based business. A program-based business, also known as a Manufacturing Program, enables manufacturers to drive their business models with forecasting tools and manage the end-to-end sales process efficiently.

-   [ObjectHierarchyRelationship](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/mfg_objecthierarchyrelationshipsettings_metadata_api.htm)

    Represents an organization’s custom field mappings for sales agreement conversion. Fields can be mapped from Opportunity and Quotes to SalesAgreement and SalesAgreementProduct.

-   [SalesAgreementSettings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/mfg_salesagreementsettings_metadata_api.htm)

    Represents settings that control the display of agreement terms metrics in sales agreements and the calculation of the actual quantity of products in sales agreements. These settings also control the approval of sales agreements.

-   [Settings](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-settings-metadata-api-parent.md)

    Represents the organization settings related to a feature. For example, your password policies, session settings, and network access controls are all available in the SecuritySettings component type.

-   [TelemetryActionDefinition](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-telemetryactiondefinition-metadata-api.md)

    Represents the action taken on a telemetry signal sent from a connected asset or vehicle, such as getting the current status of a vehicle or its component, or sending a request to perform a remote action on the vehicle or its component.

-   [TelemetryActionDefStep](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-telemetryactiondefstep-metadata-api.md)

    Represents a step in the action for a telemetry signal definition.

-   [TelemetryActnDefStepAttr](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-telemetryactndefstepattr-metadata-api.md)

    Represents the attributes of a telemetry action definition step.

-   [TelemetryDefinition](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-telemetrydefinition-metadata-api.md)

    Represents the definition of the structure of a telemetry signal sent from a connected asset or vehicle.

-   [TelemetryDefinitionVersion](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-telemetrydefinitionversion-metadata-api.md)

    Represents a version of the structure of a telemetry signal sent from a connected asset or vehicle.


