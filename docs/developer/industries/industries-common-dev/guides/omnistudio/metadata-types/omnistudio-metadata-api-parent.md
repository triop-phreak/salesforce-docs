---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3feaa974c2a38085bf8905ef7b1dab9c736d1551a2c53dedc3f015b7cccf334f
title: Omnistudio Metadata API Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/metadata-types/omnistudio-metadata-api-parent.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/omnistudio-metadata-api-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e9743d60436ec49727a7bfeaf06f2f33f12156776067704e9ecbee5646ef61a
products:
  - Industry Solutions
---

# Omnistudio Metadata API Types

Metadata API enables you to access some types and feature settings that you can customize in the user interface.

- **[Flow for Omnistudio](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/omnistudio-flow-metadata-api.md)**

  Represents the metadata associated with a flow. Use a flow to create an application that takes users through a series of pages to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

- **[DataMapperDefinition](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/meta.datamapperdefinition.md)**

  Represents a Data Mapper's header configurations, such as its name and type. Data Mappers transfer and transform data between Salesforce and Omnistudio components. They act as data sources in Flexcards and as actions in Omniscripts.

- **[FlexcardDefinition](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/meta.flexcarddefinition.md)**

  Each row represents a Flexcard's configuration such as its name and author. A Flexcard can display data and launch actions or Omniscripts. This object stores specific information about a Flexcard to render it at runtime.

- **[IntegrationProcdDefinition](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/meta.integrationprocddefinition.md)**

  Represents an Integration Procedure's header configurations, including its type and subtype. Integration Procedures bundle server-side data operations for efficiency. They act as data sources in Flexcards and as actions in Omniscripts.

- **[OmniDataTransform](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/meta-omnidatatransform.md)**

  Represents the header configuration of a DataRaptor.

- **[OmniExtTrackingDef](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/meta-omniexttrackingdef.md)**

  Represents a connection between an OmniTrackingGroup in OmniAnalytics and a third-party Analytics system such as Google Analytics.

- **[OmniIntegrationProcedure](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/meta-omniintegrationprocedure.md)**

  Represents an Omnistudio Integration Procedure for the Discovery Framework. It enables declarative, server-side processing to perform multiple actions in a single server call, supporting sales, service, and other business workflows. For Discovery Framework, the customization type is `discoveryframework`.

- **[OmniInteractionAccessConfig](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/meta-omniinteractionaccessconfig.md)**

  Represents configuration settings for access to Omnistudio FlexCard caching and data sources.

- **[OmniInteractionConfig](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/meta-omniinteractionconfig.md)**

  Represents configuration settings for Omnistudio.

- **[OmniScript](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/meta-omniscript.md)**

  Represents an OmniScript for the Discovery Framework, which guides users through sales, service, and other business processes. For Discovery Framework, the customization type is `discoveryframework`.

- **[OmniscriptDefinition](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/meta-omniscriptdefinition.md)**

  Represents the header configuration of an Omniscript. Each row represents an Omniscript's header configurations, such as its type, subtype, and name. An Omniscript helps build guided digital experiences. This object stores primary information about an Omniscript to render it at runtime.

- **[OmniStudioSettings](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/meta-omnistudiosettings.md)**

  Represents the settings that help administrators turn on specific Omnistudio features and capabilities at the organization level.

- **[OmniTrackingGroup](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/meta-omnitrackinggroup.md)**

  Represents a group of FlexCard and OmniScript components that have their user interactions tracked together in OmniAnalytics.
