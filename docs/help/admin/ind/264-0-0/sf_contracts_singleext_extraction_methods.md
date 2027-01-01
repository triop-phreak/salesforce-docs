---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce90f400f725cf047943e354cdf9823c1d2549dc1f54d90eb0a53d3f383a91e3
title: Single Document Extraction Methods Fallback Behavior
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_singleext_extraction_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_singleext_extraction_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf581f26305ffe691d2dcbdb5a43f32c98a3b04e267ed5084ea0b521443eb22b
description: Contracts AI provides different extraction methods to identify and pull data from uploaded documents. Each method has specific performance characteristics, and fallback behaviors.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Single Document Extraction Methods Fallback Behavior

Contracts AI provides different extraction methods to identify and pull data from uploaded documents. Each method has specific performance characteristics, and fallback behaviors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

The extraction method applies automatically based on enabled settings.

- If Document AI is turned on, use Document AI for extraction.
- If Document AI is turned on but can’t process the document because of an error, check whether Industries Einstein is turned on.
    - If Industries Einstein is on, use Industries Einstein to continue extraction.
    - If Industries Einstein isn’t on, use multimodal extraction.
- If Document AI isn’t turned on, check whether Industries Einstein is turned on.
    - If Industries Einstein is on, use Industries Einstein for extraction.
    - If Industries Einstein isn’t on, use multimodal extraction.
- If Document AI and Industries Einstein aren’t available or fails, then multimodal extraction becomes the final fallback method.