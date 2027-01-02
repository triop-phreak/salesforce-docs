---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b09843003c5166f88224da0bebffbd82ff6bf93bf4c4dba9aed4793440907f5b
title: Understanding Metadata API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/introduction/meta-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df577e84556525249c3f64c2869c4b216aaa1e744cf48d38e0586918d9cd1fa1
products:
  - Salesforce Platform
---

# Understanding Metadata API

Learn how the Salesforce Metadata API manages org configurations. Easily deploy, retrieve, and move customizations across orgs.

**tip:** Looking for reference docs for Metadata API types? Head over to [Metadata Types](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/meta-types-list.html) in the **Reference** tab.

## Salesforce Metadata

Metadata is data that describes other data. To understand how Salesforce defines metadata, contrast business data with Salesforce metadata. Business data includes the records that directly correspond to your company’s business such as an address, account, or product. Salesforce metadata describes the schema, process, presentation, authorization, and general configuration of your Salesforce org.

To contrast Salesforce metadata with business data, first examine how schema metadata describes the properties of business data. For example, the Salesforce standard object [Address](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_address.htm) has schema metadata and business data. Address fields such as _Address Type_, _City_, and _Postal Code_, are all schema metadata. The corresponding values in each field, such as Mailing address, Chicago, IL, and 60106, are all data. While personally identifiable information (PII) is usually found in business data, metadata can also include PII, such as custom object names, report names, etc.

Metadata in Salesforce also defines how your org functions. For example, process metadata describes what happens when a user presses the Save button. Presentation metadata concerns the layout of your org, and authorization metadata determines user access. Salesforce metadata also describes your org’s general configuration. For example, you can configure Chatter to block emoticons in posts.

Metadata API works with metadata types and components. A metadata type defines the structure of application metadata. A metadata component is an instance of a metadata type. The fields and values of a metadata type are all metadata. For example, the metadata type [CustomTab](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_tab.htm) represents a custom tab that displays content. The CustomTab field _hasSidebar_ indicates if the tab is on the sidebar panel, which is an example of metadata determining presentation. Metadata types like CustomTab build the metadata model that describe how your org is structured, displayed, or functions. Use Metadata API to develop customizations and build tools that manage the metadata model, not the data itself.

## Metadata API Functionality

The main purpose of Metadata API is to move metadata between Salesforce orgs during the development process. Use Metadata API to deploy, retrieve, create, update, or delete customization information, such as custom object definitions and page layouts. Metadata API doesn’t work directly with business data. To create, retrieve, update, or delete records such as accounts or leads, use [SOAP API](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/) or [REST API](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/).

You can move metadata with one of two ways. The first method is with Metadata API `deploy()` and `retrieve()` calls. Admins often use the `deploy()` and `retrieve()` calls to move the full metadata model. These calls are best fit for the final stages of development, such as deploying tested customizations to the production org.

The second method is source push and pull commands that move only changes in metadata. These commands use source tracking, which makes them friendlier for developers and better for intermediary stages of development.

**See Also**

- [Metadata Components and Types](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-objects-intro.md)
- [Declarative (File-Based) Metadata API Calls](https://developer.salesforce.com/docs/platform/api-metadata/using/file-based.md)
- [source Commands](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_force_source.htm#cli_reference_force_source)
