---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c1593e51ab2d8a12306aab1831ab167af576df60fd6d4fb96afc00e0f2d29eb
title: Considerations for Earlier Versions of Omnistudio Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_postupgrade_postinstall_docgen_two.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_postupgrade_postinstall_docgen_two.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07a31cbb55aaf57b5cb151e75482b4ed9d9a1a1cb72b343efbd6bf77a4003978
description: Most Salesforce customers are using the modern version of Omnistudio Document Generation, sometimes called "Document Generation 2.0". However, if you haven't upgraded to "Document Generation 2.0", you will need to take action to bring your org up to speed.
products:
  - Omnistudio Document Generation
release: "264"
---
# Considerations for Earlier Versions of Omnistudio Document Generation

Most Salesforce customers are using the modern version of Omnistudio Document Generation, sometimes called "Document Generation 2.0". However, if you haven't upgraded to "Document Generation 2.0", you will need to take action to bring your org up to speed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Version Considerations

- If you are using the Summer '25 or later release, then you're on the latest version of Omnistudio Document Generation.
- If you are using a release prior to Summer '25, contact Salesforce Support. You must request to turn on the server-side document generation org permissions. See [Request Access for Vlocity Server-Side Document Generation](https://help.salesforce.com/s/articleView?id=000389514&type=1&language=en_US).
- If you're unsure where you fit in, we suggest that your System Administrator contact Salesforce Support.

For more information about the change to Document Generation 2.0, see [Automatic Enablement of Document Generation 2.0 in Summer ’25](https://help.salesforce.com/s/articleView?id=004634300&type=1&language=en_US).

## How Do I Verify That I'm Using Document Generation 2.0

The generated PDF's properties will show Aspose as the producer if Document Generation 2.0 is being used.