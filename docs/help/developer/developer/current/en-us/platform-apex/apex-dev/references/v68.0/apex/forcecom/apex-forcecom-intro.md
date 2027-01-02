---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 26824a880a107834d839c4acc17dcfba830d011b04aaf3c00bb7925ed48a8f9f
title: Using Salesforce Features with Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/forcecom/apex-forcecom-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-forcecom-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d023206e06ee40eb1beaf36ce649605e9e1f978a4b41f017ac6c9a97ee65b11
products:
  - Salesforce Platform
---

# Using Salesforce Features with Apex

Many features of the Salesforce user interface are exposed in Apex so that you can access them programmatically in the Lightning Platform. For example, you can write Apex code to post to a Chatter feed, or use the approval methods to submit and approve process requests.

- **[Actions](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/publisheractions/apex-quickaction.md)**


    Create quick actions, and add them to your Salesforce Classic home page, to the Chatter tab, to Chatter groups, and to record detail pages. Choose from standard quick actions, such as create and update actions, or create custom actions based on your company’s needs.

- **[Apex Cursors](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apexcursors/apex-cursors.md)**


    Use Apex cursors to break up the processing of a SOQL query result into pieces that can be processed within the bounds of a single transaction. Cursors provide you with the ability to work with large query result sets, while not actually returning the entire result set. You can traverse a query result in parts, with the flexibility to navigate forward and back in the result set. Package developers and advanced developers can use cursors to work with high-volume and high-resource processing jobs. Cursors combined with chained queueable Apex jobs are a powerful alternative to batch Apex and address some of Batch Apex’s limitations.

- **[Approval Processing](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/approvalprocessing/apex-process.md)**


    An approval process automates how records are approved in Salesforce. An approval process specifies each step of approval, including from whom to request approval and what to do at each point of the process.

- **[Authentication](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/authentication/authentication.md)**


    Salesforce provides various ways to authenticate users. Build a combination of authentication methods to fit the needs of your org and your users’ use patterns.

- **[Chatter Answers and Ideas](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/communityzones/apex-forcecom-zones-communities.md)**


    In Chatter Answers and Ideas, use zones to organize ideas and answers into groups. Each zone can have its own focus, with unique ideas and answers topics to match that focus.

- **[Use Cases for the CommercePayments Namespace](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/commercepayments/apex-commercepayments-use-cases.md)**


    Review walkthroughs, use cases, and reference material for the `CommercePayments` platform.

- **[Connect in Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/connectapi/connectapi-overview.md)**


    Use Connect in Apex to develop custom experiences in Salesforce. Connect in Apex provides programmatic access to B2B Commerce, CMS managed content, Experience Cloud sites, topics, and more. Create Apex pages that display Chatter feeds, post feed items with mentions and topics, and update user and group photos. Create triggers that update Chatter feeds.

- **[Moderate Chatter Private Messages with Triggers](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/chattermessage/apex-chattermessage-triggers.md)**


    Write a trigger for ChatterMessage to automate the moderation of private messages in an org or Experience Cloud site. Use triggers to ensure that messages conform to your company’s messaging policies and don’t contain blocklisted words.

- **[Data 360 In Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/datacloudinapex/datacloudinapex.md)**


    You can use Apex with Data 360 objects, with constraints and considerations that are detailed in this topic. Further, you can mock SOQL query responses for Data 360 data model objects (DMOs) in Apex testing by using SOQL stub methods and a test class.

- **[DataWeave in Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/dataweave/dataweaveinapex.md)**


    DataWeave in Apex uses the Mulesoft DataWeave library to read and parse data from one format, transform it, and export it in a different format. You can create DataWeave scripts as metadata and invoke them directly from Apex. Like Apex, DataWeave scripts are run within Salesforce application servers, enforcing the same heap and CPU limits on the executing code.

- **[Moderate Feed Items with Triggers](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/feeditem/apex-feeditem-triggers.md)**


    Write a trigger for FeedItem to automate the moderation of posts in an org or Experience Cloud site. Use triggers to ensure that posts conform to your company’s communication policies and don’t contain unwanted words or phrases.

- **[Experience Cloud Sites](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/communities/apex-forcecom-communities.md)**


    Experience Cloud sites are branded spaces for your employees, customers, and partners to connect. You can customize and create sites to meet your business needs, then transition seamlessly between them.

- **[Email](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/inboundemail/apex-forcecom-email.md)**


    You can use Apex to work with inbound and outbound email.

- **[External Services](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/externalservices/apex-external-services.md)**


    External Services connect your Salesforce org to a service outside of Salesforce, such as an employee banking service. After you register the external service, you can call it natively in your Apex code. Objects and operations defined in the external service's registered API specification become Apex classes and methods in the `ExternalService` namespace. The registered service's schema types map to Apex types, and are strongly typed, making the Apex compiler do the heavy lifting for you. For example, you can make a type safe callout to an external service from Apex without needing to use the `Http` class or perform transforms on JSON strings.

- **[Flows](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/visualworkflow/apex-forcecom-visualworkflow.md)**


    Flow Builder lets admins build applications, known as _flows_, that automate a business process. Flows collect data and perform actions in your Salesforce org or an external system.

- **[Formula Evaluation in Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/formulaevaluation/apex-formulaeval.md)**


    Formula evaluation in Apex helps avoid unnecessary DML statements to recalculate formula field values and evaluate dynamic formula expressions. Dynamic formulas in Apex support SObjects and Apex objects as context objects. The context type that corresponds to the Apex class used in the `FormulaBuilder.withType()` method must be a global, user-defined Apex class. Any fields, properties, or methods that the formula references must also be global.

- **[Metadata](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/metadata/apex-metadata.md)**


    Salesforce uses metadata types and components to represent org configuration and customization. Metadata is used for org settings that admins control, or configuration information applied by installed apps and packages.

- **[Permission Set Groups](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/permissions/apex-permission-set-group-testing.md)**


    To provide Apex test coverage for permission set groups, write tests using the `calculatePermissionSetGroup()` method in the `System.Test` class.

- **[Platform Cache](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/platformcache/apex-cache-namespace-overview.md)**


    The Lightning Platform Cache layer provides faster performance and better reliability when caching Salesforce session and org data. Specify what to cache and for how long without using custom objects and settings or overloading a Visualforce view state. Platform Cache improves performance by distributing cache space so that some applications or operations don’t steal capacity from others.

- **[Salesforce Knowledge](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/knowledge/apex-forcecom-knowledge.md)**


    Salesforce Knowledge is a knowledge base where users can easily create and manage content, known as articles, and quickly find and view the articles they need.

- **[Salesforce Files](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/files/apex-salesforce-files.md)**


    Use Apex to customize the behavior of Salesforce Files.

- **[Salesforce Connect](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/externaldata/apex-connector-top.md)**


    Apex code can access external object data via any Salesforce Connect adapter. Use the Apex Connector Framework to develop a custom adapter for Salesforce Connect. The custom adapter can retrieve data from external systems and synthesize data locally. Salesforce Connect represents that data in Salesforce external objects, enabling users and the Lightning Platform to seamlessly interact with data that’s stored outside the Salesforce org.

- **[Salesforce Reports and Dashboards API via Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/analytics/apex-analytics-intro.md)**


    The Salesforce Reports and Dashboards API via Apex gives you programmatic access to your report data as defined in the report builder.

- **[Salesforce Sites](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/sites/apex-forcecom-sites.md)**


    Salesforce Sites lets you build custom pages and Web applications by inheriting Lightning Platform capabilities including analytics, workflow and approvals, and programmable logic.

- **[Support Classes](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/support/apex-forcecom-support.md)**


    Support classes allow you to interact with records commonly used by support centers, such as business hours and cases.

- **[Territory Management 2.0](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/territorymanagement2-0/territory2.md)**


    With trigger support for the Territory2 and UserTerritory2Association standard objects, you can automate actions and processes related to changes in these territory management records.
