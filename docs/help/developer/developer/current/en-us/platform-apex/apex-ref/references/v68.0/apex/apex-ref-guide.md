---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c8357fbda1cdb88fe74afe3b20b3f45b3defed7c32f22455dce172d96bd7215
title: Apex Reference Guide
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/apex-ref-guide.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-ref-guide.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38686b55fc95d236a7262ba5ff1230549843bd169d0ad90350c70468eb8ade93
products:
  - Salesforce Platform
---

# Apex Reference Guide

Apex is a strongly typed, object-oriented programming language that allows developers to execute flow and transaction control statements on the Salesforce Platform server, in conjunction with calls to the API. This reference guide includes built-in Apex classes, interfaces, enums, and exceptions, grouped by namespace. It also includes Apex DML statements to insert, update, merge, delete, and restore data in Salesforce.

For information on the Apex development process, see [Apex Developer Guide](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dev-guide.html).

**note:** In API version 51.0 and earlier, Apex Reference information was included in the Apex Developer Guide in the "Apex Language Reference" section.

Keep these guidelines in mind regarding API version usage:

-   Salesforce strongly recommends that you use the latest available API version.
-   If you can't upgrade to the latest version yet, use API versions released in the past three years, for improved performance, security, and compatibility.
-   To reduce complexity, consolidate your Apex codebase to use the minimal number of API versions, ideally, just one API version.

For a non-exhaustive list of major Apex behavior changes across API versions, organized by version number, see [Apex Versioned Behavior Changes](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/appendices/versioned-behavior-changes.md).

-   **[Apex Release Notes](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-releasenotes.md)**  


    Use the Salesforce Release Notes to learn about the most recent updates and changes to Apex.

-   **[Apex DML Operations](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/dml/apex-dml-section.md#apex-dml-operations)**  


    You can perform DML operations using the Apex DML statements or the methods of the `Database` class. For lead conversion, use the `convertLead` method of the `Database` class. There is no DML counterpart for it.

-   **[ApexPages Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-apexpages/apex-namespace-apexpages.md)**  


    The `ApexPages` namespace provides classes used in Visualforce controllers.

-   **[AppLauncher Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-applauncher/apex-namespace-applauncher.md)**  


    The `AppLauncher` namespace provides methods for managing the appearance of apps in the App Launcher, including their visibility and sort order.

-   **[Approval Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-approval/apex-namespace-approval.md)**  


    The `Approval` namespace provides classes and methods for approval processes.

-   **[Auth Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-auth/apex-namespace-auth.md)**  


    The `Auth` namespace provides an interface and classes for single sign-on into Salesforce and session security management.

-   **[Cache Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-cache/apex-namespace-cache.md)**  


    The `Cache` namespace contains methods for managing the platform cache.

-   **[Canvas Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-canvas/apex-namespace-canvas.md)**  


    The `Canvas` namespace provides an interface and classes for canvas apps in Salesforce.

-   **[ChatterAnswers Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-chatteranswers/apex-namespace-chatteranswers.md)**  


    The `ChatterAnswers` namespace provides an interface for creating Account records.

-   **[CommerceBuyGrp Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-commercebuygrp/apex-namespace-commercebuygrp.md)**  


    The `CommerceBuyGrp` namespace provides classes and methods for retrieving information about the buyer groups associated with a user.

-   **[CommerceExtension Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-commerceextension/apex-namespace-commerceextension.md)**  


    Use the `CommerceExtension` namespace to define resolution strategies for registered Commerce extensions.

-   **[CommerceOrders Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-commerceorders/apex-namespace-commerceorders.md)**  


    The `CommerceOrders` namespace provides classes and methods to place orders with integrated pricing, configuration, and validation.

-   **[CommercePayments Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-commercepayments/apex-namespace-commercepayments.md)**  


    Use the `CommercePayments` namespace to provide a safe and customizable platform for managing customer payments and refunds.

-   **[CommerceTax Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-commercetax/apex-namespace-commercetax.md)**  


    Manage the communication between Salesforce and an external tax engine.

-   **[commonserviceexcellence Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-commonserviceexcellence/apex-namespace-commonserviceexcellence.md)**  


    The `commonserviceexcellence` namespace provides classes used in financial account FlexCards. These classes are documented in the Agentforce Financial Services Developer Guide.

-   **[ComplianceMgmt Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-compliancemgmt/apex-namespace-compliancemgmt.md)**  


    The `ComplianceMgmt` namespace provides classes and methods to implement rule processors for compliance control.

-   **[Compression Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-compression/apex-namespace-compression.md)**  


    The Compression namespace provides classes and methods to create and extract zip files.

-   **[ConnectApi Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-connectapi/apex-classes-connect-api.md)**  


    The `ConnectApi` namespace (also called Connect in Apex) provides classes for accessing the same data available in Connect REST API. Use Connect in Apex to create custom experiences in Salesforce.

-   **[Context Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-context/apex-namespace-context.md)**  


    The `Context` namespace provides classes and methods to manage the sharing and consumption of business application data by using Context Service.

-   **[Database Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-database/apex-namespace-database.md)**  


    The `Database` namespace provides classes used with DML operations.

-   **[Datacloud Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-datacloud/apex-namespace-datacloud.md)**  


    The `Datacloud` namespace provides classes and methods for retrieving information about duplicate rules. Duplicate rules let you control whether and when users can save duplicate records within Salesforce.

-   **[DataRetrieval Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-dataretrieval/apex-namespace-dataretrieval.md)**  


    The `DataRetrieval` namespace provides classes and methods to record details of customer-agent engagements, as well as transcripts of their conversations.

-   **[DataSource Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-datasource/apex-namespace-datasource.md)**  


    The `DataSource` namespace provides the classes for the Apex Connector Framework. Use the Apex Connector Framework to develop a custom adapter for Salesforce Connect. Then connect your Salesforce organization to any data anywhere via the Salesforce Connect custom adapter.

-   **[DataWeave Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-dataweave/apex-namespace-dataweave.md)**  


    The DataWeave namespace provides classes and methods to support the invocation of DataWeave scripts from Apex.

-   **[Dom Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-dom/apex-namespace-dom.md)**  


    The `Dom` namespace provides classes and methods for parsing and creating XML content.

-   **[embeddedai Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-embeddedai/apex-namespace-embeddedai.md)**  


    The `embeddedai` namespace provides classes and methods to manage and represent records and data in Apex to support embedded AI features.

-   **[EventBus Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-eventbus/apex-namespace-eventbus.md)**  


    The `EventBus` namespace provides classes and methods for platform events and Change Data Capture events.

-   **[ExternalService Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-externalservice/apex-namespace-externalservice.md)**  


    The `ExternalService` namespace provides dynamically generated Apex service interfaces and Apex classes for complex object data types.

-   **[Flow Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-flow/apex-namespace-flow.md)**  


    The `Flow` namespace provides a class for advanced access to flows from Apex such as from Visualforce controllers and asynchronous Apex.

-   **[Flowtesting Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-flowtesting/apex-namespace-flowtesting.md)**  


    The `flowtesting` namespace provides dynamically generated Apex classes for flow tests that are created in Flow Builder.

-   **[flowuiruntime Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-flowuiruntime/apex-namespace-flowuiruntime.md)**  


    The classes and methods in this namespace are reserved for internal use only or future use.

-   **[FormulaEval Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-formulaeval/apex-namespace-formulaeval.md)**  


    The FormulaEval namespace provides classes and methods to evaluate dynamic formulas for SObjects and Apex objects. Use the methods to avoid unnecessary DML statements to recalculate formula field values or evaluate dynamic formula expressions.

-   **[disputemanagement Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-disputemanagement/apex-namespace-disputemanagement.md)**  


    The `disputemanagement` namespace classes provide services for Integration Procedures used by the Transaction Dispute Management OmniScript. These classes are documented in the Agentforce Financial Services Developer Guide.

-   **[fsccashflow Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-fsccashflow/apex-namespace-fsccashflow.md)**  


    The `fsccashflow` namespace provides classes used in the FSCCashFlow FlexCards and their child FlexCards. These classes are documented in the Agentforce Financial Services developer guide.

-   **[fsccomplaintmanagement Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-fsccomplaintmanagement/apex-namespace-fsccomplaintmanagement.md)**  


    The `fsccomplaintmanagement` namespace classes provide data helper functions for use in complaint management. These classes are documented in the Agentforce Financial Services Developer Guide.

-   **[fschousehold Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-fschousehold/apex-namespace-fschousehold.md)**  


    The `fschousehold` namespace provides classes used for households, financial accounts, goals, and plans. These classes are documented in the Agentforce Financial Services Developer Guide.

-   **[fscserviceprocesses Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-fscserviceprocesses/apex-namespace-fscserviceprocesses.md)**  


    The `fscserviceprocesses` namespace provides classes used in service process OmniScripts, such as change address and fee reversal. These classes are documented in the Agentforce Financial Services Developer Guide.

-   **[fscwmgen Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-fscwmgen/apex-namespace-fscwmgen.md)**  


    The `fscwmgen` namespace provides an interface and classes used for record alerts. These are documented in the Agentforce Financial Services Developer Guide.

-   **[industriespersonalizedfinance Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-industriespersonalizedfinance/apex-namespace-industriespersonalizedfinance.md)**  


    The `industriespersonalizedfinance` namespace classes provide data helper functions for use in personalized finance. These classes are documented in the Agentforce Financial Services Developer Guide.

-   **Functions Namespace**  


    The Functions namespace provides classes and methods used to invoke and manage Salesforce Functions.

-   **[ise_bots_apex Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-ise-bots-apex/apex-namespace-ise-bots-apex.md)**  


    The ise_bots_apex namespace provides classes and properties to facilitate dynamic content generation and data handling for menu-driven bot interactions. Create and manage dynamic menu items that adapt to user inputs, context, and underlying object data.

-   **[IssueCreditMemo Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-issuecreditmemo/apex-namespace-issuecreditmemo.md)**  


    The IssueCreditMemo namespace provides classes to create and apply credit memos against invoices or invoice lines based on dispute adjustments.

-   **[ind_mfg_sample_mgmt_apex Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-samplemgmt/apex-namespace-ind-mfg-sample-mgmt-apex.md)**  


    The ind_mfg_sample_mgmt_apex namespace provides classes and properties to manage the lifecycle and documentation of product requirements in manufacturing. Create, update, or version Product Requirement Specification records to ensure sample data remains consistent and compliant with production standards.

-   **[industriesNlpSvc](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-industriesnlpsvc/apex-namespace-industriesnlpsvc.md)**  


    Stores the objects used in Industries Einstein Natural Language Processing (NLP) services.

-   **[IndustriesDigitalLending Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-industriesdigitallending/apex-namespace-industriesdigitallending.md)**  


    The `industriesDigitalLending` namespace provides classes used in the Digital Lending OmniScripts and Integration Procedures.

-   **[Invocable Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-invocable/apex-namespace-invocable.md)**  


    The `Invocable` namespace provides classes for calling invocable actions from Apex.

-   **[InvoiceWriteOff Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-invoicewriteoff/apex-namespace-invoicewriteoff.md)**  


    The `InvoiceWriteOff` namespace provides classes to create credit memos with the total charge amount on the invoice as the write-off amount.

-   **[IsvPartners Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-isvpartners/apex-namespace-isvpartners.md)**  


    The `IsvPartners` namespace provides a class associated with Salesforce ISV partner use cases, such as optimizing code, providing great customer trial experiences, and driving feature adoption.

-   **[KbManagement Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-kbmanagement/apex-namespace-kbmanagement.md)**  


    The `KbManagement` namespace provides a class for managing knowledge articles.

-   **[LxScheduler Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-lxscheduler/apex-namespace-lxscheduler.md)**  


    The `LxScheduler` namespace provides an interface and classes for integrating Salesforce Scheduler with external calendars.

-   **[Messaging Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-messaging/apex-namespace-messaging.md)**  


    The `Messaging` namespace provides classes and methods for Salesforce notifications and email functionality.

-   **[Metadata Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-metadata/apex-namespace-metadata.md)**  


    The `Metadata` namespace provides classes and methods for working with custom metadata in Salesforce

-   **[PlaceQuote Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-placequote/apex-namespace-placequote.md)**  


    The `PlaceQuote` namespace provides classes and methods to create or update quotes with pricing preferences and configuration options.

-   **[Pref_center Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-pref-center/apex-namespace-pref-center.md)**  


    The Pref_center namespace provides an interface, classes, and methods to create and retrieve data in forms in Preference Manager. Preference Manager, previously called Preference Center, is a feature within the Privacy Center app.

-   **[Process Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-process/apex-namespace-process.md)**  


    The `Process` namespace provides an interface and classes for passing data between your organization and a flow.

-   **[QuickAction Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-quickaction/apex-namespace-quickaction.md)**  


    The `QuickAction` namespace provides classes and methods for quick actions.

-   **[renew_assets_summary Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-renew-assets-summary/apex-namespace-renew-assets-summary.md)**  


    The renew_assets_summary namespace provides classes that retrieve details about renewable assets to create renewal opportunities.

-   **[Reports Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-reports/apex-namespace-reports.md)**  


    The `Reports` namespace provides classes for accessing the same data as is available in the Salesforce Reports and Dashboards REST API.

-   **[RevSignaling Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-revsignaling/apex-namespace-revsignaling.md)**  


    The `RevSignaling` namespace provides classes to extend the standard procedure plan implementation through custom logic. A procedure plan helps you set up your procedures, configure the procedure execution settings, and relate them to a context definition in one centralized location based on your requirements.

-   **[RevSalesTrxn Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-revsalestrxn/apex-namespace-revsalestrxn.md)**  


    The `RevSalesTrxn` namespace provides classes and methods to create a sales transaction, such as a quote or an order, with integrated pricing and configuration.

-   **[RichMessaging Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-richmessaging/apex-namespace-richmessaging.md)**  


    Provides objects and methods for handling content in enhanced Messaging channels.

-   **[RulesAppln Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-rulesappln/apex-namespace-rulesappln.md)**  


    The RulesAppln namespace contains output classes that store details about a rules-based application of payments and credits.

-   **[runtime_industries_cpq Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-runtime-industries-cpq/apex-namespace-runtime-industries-cpq.md)**  


    The runtime_industries_cpq namespace provides classes and methods to search products or to manage products, catalogs, and categories.

-   **[runtime_industries_insurance Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-runtime-industries-insurance/apex-namespace-runtime-industries-insurance.md)**  


    The `runtime_industries_insurance` namespace provides options classes for insurance operations, such as creating and updating insurance quotes, generating insurance clauses, and running insurance rating.

-   **[Schema Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-schema/apex-namespace-schema.md)**  


    The `Schema` namespace provides classes and methods for schema metadata information.

-   **[Search Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-search/apex-namespace-search.md)**  


    The `Search` namespace provides classes for getting search results and suggestion results.

-   **[setup_flow_performance Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-setup-flow-performance/apex-namespace-setup-flow-performance.md)**  


    The class and methods in this namespace are for internal use only.

-   **[SF_Archive Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-sf-archive/apex-namespace-sf-archive.md)**  


    The `SF_Archive` namespace provides classes for testing Apex code that calls Archive Apex.

-   **[Sfc Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-sfc/apex-namespace-sfc.md)**  


    The Sfc namespace contains classes used in Salesforce Files.

-   **[Sfdc_Checkout Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-sfdc-checkout/apex-namespace-sfdc-checkout.md)**  


    The Sfdc_Checkout namespace provides an interface and classes for B2B Commerce apps in Salesforce.

-   **[Sfdc_Enablement Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-sfdc-enablement/apex-namespace-sfdc-enablement.md)**  


    The `sfdc_enablement` namespace provides classes for creating custom learning items to implement custom exercise types in Enablement programs. Lightning web components are used to render the custom exercises on Program Builder.

-   **[sfdc_surveys Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-sfdc-surveys/apex-namespace-sfdc-surveys.md)**  


    The `sfdc_surveys` namespace provides an interface for shortening survey invitations.

-   **[sfdw Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-sfdw/apex-namespace-sfdw.md)**  


    Contains classes that describe Digital Wallet consumption card status and the alerts triggered when consumption crosses a threshold.

-   **[sfsqlquery Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-sfsqlquery/apex-namespace-sfsqlquery.md)**  


    Contains classes for executing SQL queries against Data 360 data spaces from Apex.

-   **[Site Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-site/apex-namespace-site.md)**  


    The `Site` namespace provides an interface for rewriting Sites URLs.

-   **[Slack Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-slack/apex-namespace-slack.md)**  


    The `Slack` Namespace provides tools designed to accelerate and ease the process of developing Slack apps on the Salesforce platform.

-   **[Support Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-support/apex-namespace-support.md)**  


    The `Support` namespace provides an interface used for Case Feed.

-   **[System Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-system/apex-namespace-system.md)**  


    The `System` namespace provides classes and methods for core Apex functionality.

-   **[TerritoryMgmt Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-territorymgmt/apex-namespace-territorymgmt.md)**  


    The `TerritoryMgmt` namespace provides an interface used for territory management.

-   **[TxnSecurity Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-txnsecurity/apex-namespace-txnsecurity.md)**  


    The `TxnSecurity` namespace provides an interface used for transaction security.

-   **[UserProvisioning Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-userprovisioning/apex-namespace-userprovisioning.md)**  


    The `UserProvisioning` namespace provides methods for monitoring outbound user provisioning requests.

-   **[VisualEditor Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-visualeditor/apex-namespace-visualeditor.md)**  


    The `VisualEditor` namespace provides classes and methods for interacting with the Lightning App Builder. The classes and methods in this namespace operate on Lightning components, which include Lightning web components and Aura components.

-   **[Wave Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/reference/ns-wave/apex-namespace-wave.md)**  


    The classes in the `Wave` namespace are part of the CRM Analytics Analytics SDK, designed to facilitate querying CRM Analytics data from Apex code.

-   **[Appendices](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-appendices.md)**  


