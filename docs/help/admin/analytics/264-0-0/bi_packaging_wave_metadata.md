---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6f2adefa93deaa5bcff692ff22979cabc9b0160998d4061962cd033ab3039e6
title: Use the Metadata API for CRM Analytics Assets and User XMD
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_packaging_wave_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_packaging_wave_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c5c04aa86c59514251916d4f10200bcf7f8d7056a14db46b37ffc997bf4d1c7
description: CRM Analytics provides full support for the Metadata API, which can be used to retrieve, deploy, create, update, or delete customizations for your organization.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Use the Metadata API for CRM Analytics Assets and User XMD

CRM Analytics provides full support for the Metadata API, which can be used to retrieve, deploy, create, update, or delete customizations for your organization.

Every time your Salesforce organization is customized, its metadata is modified. Editing page layouts, creating a custom field, or adding a CRM Analytics dataflow are all metadata updates. Metadata is the information that describes the configuration of your organization and of your CRM Analytics assets. It’s data about your data. For example, the metadata type WaveLens includes properties that describe the lens—what dataset it uses, the label of the dashboard, what visualization widget type it uses (pivottable, stackvbar, heatmap, and so on).

You can create your own custom metadata types, which enable you to create your own setup objects whose records are metadata rather than data. Rather than building apps from data records in custom objects or custom settings, you can create custom metadata types and add metadata records, with all the manageability that comes with metadata: package, deploy, and upgrade.

You can create dashboards with reusable components. These components are a type of dashboard widget that contain other widgets, pages, and Lightning Web Components. The metadata type WaveComponent allows you to create and distribute dashboard components via packages and change sets.

While the [Metadata API](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-intro.html) is the foundation on which change sets and packaging is built, developers can use the Metadata API to manipulate their CRM Analytics assets. For example, your application could retrieve metadata about your dashboards and back it up to (and restore from) some repository, effectively providing version control.

You can package and deploy user XMD too. User XMD is a JSON document that allows an application to override certain metadata for a dataset. You can govern settings to control how the data is presented—for example, colors, formats, and labels. To deploy the overridden dataset metadata, you must package the user XMD attributes. Metadata API support allows migration tools to migrate datasets with user XMD between orgs—for example, you can migrate user XMD overrides from sandbox to production. Partners can deploy their application-specific user XMD with their AppExchange package. They retain control of the user XMD and can update it with future package versions. Refer to the [WaveXmd](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-wavexmd.html) metadata type in the Metadata API Developer Guide.

The following CRM Analytics metadata types are supported in the Metadata API:

- [`WaveApplication`](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-waveapplication.html)
- [`WaveComponent`](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-wavecomponent.html)
- [`WaveDashboard`](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-wavedashboard.html)
- [`WaveDataflow`](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-wavedashbohttps://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-wavedataflow.htmlard.html)
- [`WaveDataset`](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-wavedataset.html)
- [`WaveLens`](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-wavelens.html)
- [`WaveRecipe`](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-waverecipe.html)
- [`WaveXmd`](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-wavexmd.html)
- [`WaveTemplateBundle`](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-wavetemplatebundle.html)

#### See Also

- [_Understanding Metadata API_](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-intro.html)