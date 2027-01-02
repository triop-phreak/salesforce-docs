---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d85a44ef628988162fa335d03e61375e2a7556b7736467b48572c416a5af386e
title: Versioning Considerations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-version-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-version-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2b04f99cb02e3876f770d85fd9121a5bedb8c42fa2a97efab13742e9fe97546
products:
  - Salesforce Platform
---
# Versioning Considerations

Consider these guidelines when working with LWC API versioning.

- Components on the same page or within the same managed package can have different API versions.
- Versioning support began with API version 58.0. If you use an `apiVersion` that's earlier than 58.0, LWC uses 58.0.
- You can't use a future API version. If you set an `apiVersion` that's later than the latest version available, you'll receive an error when you try to save the component to Salesforce.
- Components that previously didn't set an `apiVersion` tag for the component have one added automatically when the component is retrieved from Salesforce. The API version added is the same as the component already uses. This ensures that the component's behavior won't change when you save it with the new `apiVersion` tag.
- LWC API versioning isn't available for Aura components and LWR.
- LWC API versioning is available only for custom components in Lightning Experience or Experience Builder sites that include the `*.js-meta.xml` file.
- LWR doesn't support versioned behavior when custom components are used outside of Lightning Experience or Experience Builder sites. In that context, components use the latest LWC API version.
