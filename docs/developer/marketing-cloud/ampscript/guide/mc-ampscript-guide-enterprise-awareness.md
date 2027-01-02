---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aab25da4809e18550db09dcf53a9850d3fa2ea33692e56a0448ab8794426e7b9
title: Using AMPscript Language Elements with Enterprise Awareness
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/guide/mc-ampscript-guide-enterprise-awareness.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/guide/mc-ampscript-guide-enterprise-awareness.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88b707ba786caf80c68b289e0f6981b4c08a94fabc0a9ec3c048da2aed1cb095
products:
  - Marketing Cloud Engagement
---
# Using AMPscript Language Elements with Enterprise Awareness

These AMPscript functions include Enterprise awareness:

- `LookupRows()`
- `Lookup()`
- `LookupOrderedRows()`

You can use the `ENT.` prefix with these functions to indicate to the system that the data extension operated on exists at the parent Enterprise level.

In the following example, the system looks up data from the MERCHANT data extension, which is stored at the Enterprise Administrator level:

```
%%[
  Var @rows
  Set @rows = LookupRows("Ent.Merchants","TRAVELWEB_MERCHANT_ID",200043800)
]%%

<p>%%=Field(Row(@rows,1),"merchant_name")=%%</p>
```
