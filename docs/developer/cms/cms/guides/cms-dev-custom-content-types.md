---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea3acf2de754a5fc15aaeea03eedced4add539ee658a36a17a183829d15e6a0a
title: Custom Content Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-dev-custom-content-types.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-custom-content-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10aa7e620a1cd6004b67abcd30b7c4716f3ad0db83861f4cdf4211ffffc6cff8
products:
  - Salesforce CMS
---
# Custom Content Types

When a user creates content, such as a blog or event, the content type determines its fields and how each field behaves. For example, a blog has a field dedicated to the author’s name to separate it from the body. CMS provides some content types by default, and you can create custom types for other content, such as blogs, events, or product layouts. Create, edit, and delete custom content types with the CMS Content Type Manager app from AppExchange, or programmatically with Metadata API or Tooling API.

You can have up to 100 active custom content types, in addition to the standard types. To add more custom types, contact Salesforce.

## Design Content Type Fields

Before you create a custom content type, separate the content into fields. For each field, assign attributes to configure the field’s behavior. For example, to make a field required, assign the required attribute to the field and set its value to true. For the attributes that you can apply to a field, see [ManagedContentType](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_managedcontenttype.htm) in _Metadata API Developer Guide_.

Each custom content type can have up to 15 fields.

## Add Content Types to CMS

Add your custom content type to CMS with one of these methods.

- Use [CMS Content Type Manager](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N3A00000G5spmUAB), available in AppExchange, for a convenient point-and-click way to create content types within Lightning Experience.
- Create a [ManagedContentType](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_managedcontenttype.htm) XML component for your custom content type, and use Metadata API to add it to CMS.
- Create a [ManagedContentType](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_managedcontenttype.htm) JSON object for your custom content type, and use Tooling API to add it to CMS.

## Create Content Pages for Custom Content Types

Each content type has its own detail page that determines how the content displays when viewed in CMS. After you create a custom content type, create a CMS content detail page designed for the content type. For more information, see [Create a Detail Page](https://help.salesforce.com/articleView?id=cms_customcontenttype-detailpage.htm) in Salesforce Help.
