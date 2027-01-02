---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30a12475871422cb6502a1aaeaa931d74436899bb429e2ad7ca3c99bd3c24d5b
title: Apex Classes for Trade Promotion Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cg-tpm-apex-classes-for-trade-promotion-management.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-tpm-apex-classes-for-trade-promotion-management.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be19e7f132430cdb0d995e59e3d8077a212175372e1f133e474b4f13bb5fb13e
products:
  - Consumer Goods
---

# Apex Classes for Trade Promotion Management

This section lists the Apex classes related to Trade Promotion Management.

-   **[Calendar Launchpad Customization](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/tpm-trade-calendar-launchpad-customization/tpm-calendar-launchpad.md)**  


    Customize the hover content and the buttons for a promotion on the TPM calendar launchpad UI by creating an Apex class as a customization hook.

-   **[DataCloudExportScheduler Class](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/cg-tpm-apex-datacloudexportscheduler.md)**  


    This Class is used to trigger a data cloud process on the processing service.

-   **[JobStatusNotificationService Class](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/cgcloud-jobstatusnotificationservice.md)**  


    Processes job status notifications from external batch processing systems for Trade Promotion Management operations.

-   **[Promotion and Tactic Transfer Customization](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/tpm-ui-promotion-transfer-customization/tpm-promotion-transfer.md)**  


    When you save a promotion in Trade Promotion Management (TPM), it triggers a transfer of the planned promotion to Retail Execution (RE). You can modify the saved promotion and its associated tactic or tactic product details before they get transferred by creating two different callable Apex classes as customization hooks.

-   **[Promotion Header LWCs](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/promotion-header-customization/tpm-promotion-header.md)**  


    The TPM Promotion header LWCs provide access to the entire TPM promotion header and specific header slots.

-   **[PromotionPushRemoteActionExtension Class](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/global-tpm-promotion-push-remote-action.md)**  


    This Apex class provides programmatic access to the TPM Push Promotion Process Remote Actions.

-   **[RTR Report Classes](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/rtr-report-classes/rtr-report-execution-classes-parent.md)**  


    The RTR report-related APEX classes provide programmatic access to the TPM Real Time Reporting (RTR) report data.

-   **[ScheduleTPMAccrualProcessChain Class](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/global-tpm-accrual-process.md)**  


    This Apex class initiates TPM Accrual Process orchestrator after ensuring the accrual export configuration is successfully updated.

-   **[tpmGenericUtils Module](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/tpmgenericutilsmodulereference/tpmgenericutils-module-reference.md)**  


    The `tpmGenericUtils` module provides replacements for accessing the `@salesforce` modules on components that have the `cgcloud` runtime namespace.

-   **[Account Plan LWC Reference](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/tpm-account-plan-ui-customization/tpm-account-plan-component-referance.md#account-plan-lwc-reference)**  


    The `tpm-account-plan` LWC is a service component that loads a TPM account plan, exposing methods to update the account plan state, and events to keep all UI components of the account plan page in sync when the account plan state changes.

-   **[Manual Inputs Class](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/tpm-manualinputs/tpm-manualinputs.md#manual-inputs-class)**  


    This APEX class provides programmatic access to the TPM Promotion Manual Inputs for Calculation Overrides. This class is used also for Scenario Manual Inputs on Promotion.

-   **[tpm-promotion Component](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/tpm-promotioncomponentreference/tpm-promotion-component-referance.md#tpm-promotion-component)**  


    The `tpm-promotion` LWC is a service component that loads a TPM promotion, exposing methods to update the promotion state, and events to keep all UI components of the promotion page in sync when the promotion state changes. This component is provided as part of the released managed package.

-   **[ParticipatingCustomers Class](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/tpm-participatingcustomers/tpm-participatingcustomers.md#participatingcustomers-class)**  


    This APEX class provides programmatic access to the TPM Promotion Participating Customers List used in the Promotion Push process.

-   **[ParticipatingCustomers.ParticipatingCustomer Class](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/tpm-participatingcustomers.participatingcustomer/tpm-participatingcustomer-2.md#participatingcustomersparticipatingcustomer-class)**  


    This APEX class provides programmatic access to a Participating Customer associated to an instance of TPM_ParticipatingCustomers.

-   **[ProductFilter Class](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/tpm-productfilter/tpm-productfilter.md#productfilter-class)**  


    This APEX class provides programmatic access to the TPM Promotion Product Filter used in the Promotion. This Product Filter defines the Products that are included in the Promotion.

-   **[ProductFilter.ManualProduct Class](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/tpm-productfilter.manualproduct/tpm-productfilter.manualproduct.md#productfiltermanualproduct-class)**  


    This APEX class provides programmatic access to a Manual Products associated to an instance of TPM_ProductFilter.

-   **[Promotion Class](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/tpm-promotion/tpm-promotion.md#promotion-class)**  


    This APEX class provides programmatic access to the TPM Promotion SObject and it’s related SObjects.

-   **[Promotion.DoWork Class](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/tpm-promotion.dowork/tpm-promotion.do.work.md#promotiondowork-class)**  


    This APEX interface provides the capability to perform additional work once a promotion is completed and the related records are committed to the database. The transaction will be rolled back if there any any errors reported during the doWork execution.

-   **[Promotion.Record](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/tpm-promotion-record/tpm-promotion.record.md#promotionrecord)**  


    This APEX class provides a wrapper to Promotion SObject Records. Each instance wraps an SObject Record related to the parent TPM_Promotion and provide methods to manipulate them in order to flag them for insertion or deletion. It also provides methods to extract the underlying SObject records so updates can be made.

-   **[Promotion.TacticRecord](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/tpm-promotion-tacticrecord/tpm-promotiontacticrecord.md#promotiontacticrecord)**  


    This APEX class provides a wrapper to Promotion Tactic SObject Records. Each instance wraps an SObject Record related to the parent TPM_Promotion and provide methods to manipulate them in order to flag them for insertion or deletion. It also provides methods to extract the underlying SObject records so updates can be made.

-   **[SubAccounts](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/tpm-subaccounts/tpm-subaccounts.md#subaccounts)**  


    Creates an empty sub accounts structure.

-   **[SubAccounts.SubAccount](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/tpm-subaccounts.subaccount/tpm-subaccountssubaccount.md#subaccountssubaccount)**  


    This APEX class provides programmatic access to a single Sub Account information contained in a TPM_SubAccounts instance.

-   **[Scenarios Class](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/tpm-scenarios/tpm-scenarios.md#scenarios-class)**  


    This APEX class provides programmatic access to the TPM Promotion Scenario information used in the Promotion. Scenarios define selectable sets of Promotion Level Manual Inputs overrides to simulate different combinations of active/inactive tactics and KPI overrides in a TPM Promotion. A TPM_Scenarios structure can contain up to five scenarios information.

-   **[Scenarios.ScenarioParameter Class](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/tpm-scenarios.scenarioparameter/tpm-scenarios.scenarioparameter.md#scenariosscenarioparameter-class)**  


    This APEX class provides programmatic access to a single scenario parameter information contained in a TPM_Scenarios instance.

-   **[User Interface Customization](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/tpm-ui-customization.md)**  


    This section provides information on how to customize the TPM user interface.

-   **[UI Edit Access Rights Customization](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/tipm-ui-edit-access/tpm-ui-edit-access.md)**  


    Edit Access Rights (EARights) is a mechanism used by the TPM UI application to selectively enable or disable certain functionality, or UI elements, depending on the business logic.

-   **[Trade Promotion Management Service APIs](https://developer.salesforce.com/docs/industries/retail-api/guide/cgcloud-tpm-apis/cgcloud-tpm-service-introduction.md)**  


    Trade Promotion Management (TPM) is the process of planning, budgeting, presenting, and running incentive programs between consumer goods manufacturers and retailers.

-   **[Trade Promotion Management Transformation Engine Workflows](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/sp9-workflow-steps-design.md)**  


    The workflow comprises APEX callable class to apply the transformations from the input `JSON` into the output structure.

-   **[Promotion Creation Workflow](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/promotion-creation-workflow.md)**  


    This section describes the list of workflow step rules that must be provided from core.

-   **[Promotion Copy Workflow](https://developer.salesforce.com/docs/industries/retail-api/guide/apex-api/promotion-copy-workflow.md)**  


    This section describes the list of workflow step rules that must be provided from core.

-   **[Scheduling Jobs](https://developer.salesforce.com/docs/industries/retail-api/guide/cgcloud-tpm-apis/cgtpm-scheduling-jobs.md)**  


    Most of the scheduling job endpoints use the Job Chain Process Flow.


