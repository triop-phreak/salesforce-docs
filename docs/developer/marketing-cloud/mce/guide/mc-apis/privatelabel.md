---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09d793dc4ec724712c81e3028270ac17c94458172f58f58909660515c55439b9
title: PrivateLabel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/privatelabel.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/privatelabel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50f1ca007fb953a45a4e29c7321a296f9438e3f79f18d955bde8c8f4a93d7ca9
products:
  - Marketing Cloud Engagement
---
# PrivateLabel

Contains information regarding Brand Builder settings.

## Properties

| Name              | Data Type | Description                                                                                                                                           |
| ----------------- | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ColorPaletteXML` | String    | XML string used to define colors in private label.                                                                                                    |
| `Delete`          | Int       | Indicates whether an object is deleted.                                                                                                               |
| `ID`              | Int       | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                            |
| `LogoFile`        | String    | Name of file for logo used in the upper-left corner of the web interface. The image file must be located in the Portfolio of the appropriate account. |
| `Name`            | String    | Name of the object or property.                                                                                                                       |
| `SetActive`       | Boolean   | Defines whether an object is active. For Brand Builder, only one PrivateLabel object can be active at one time.                                       |
