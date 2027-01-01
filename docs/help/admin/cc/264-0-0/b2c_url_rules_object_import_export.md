---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c04eb0471667bca98a825d15245ef06152b58b0801c366c5b5c28479d78932c1
title: URL Rules Object Import/Export in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_url_rules_object_import_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_url_rules_object_import_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e9fc488cd0ba11a3d72ddea880bfaee0cac61e765364da21cc591fbac2e280e
description: Use the redirecturl.xsd schema file to import URL redirects.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# URL Rules Object Import/Export in B2C Commerce

Use the redirecturl.xsd schema file to import URL redirects.

_Granularity:_ any rule that determines the format of URLs for the storefront.

## Business Manager Import Location

**Administration** | **Site Development** | **Site Import & Export**

## Pipelets

N/A

## Schema Elements

As of release 14.8, the schema allows multiple pipeline-aliases sections, where each section can have an optional language attribute that specifies the locale.

```markup
<pipeline-aliases xml:lang="x-default">
	<pipeline-alias pipeline="Home-Show">home</pipeline-alias>
</pipeline-aliases>

<pipeline-aliases xml:lang="de">
	<pipeline-alias pipeline="Home-Show">startseite</pipeline-alias>
</pipeline-aliases>
```