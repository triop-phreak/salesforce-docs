---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9b1db14fcf5c2aa40b3e7eee3ba16677cafeae5012ada0768ff29067a02a89e
title: Compare Quote Versions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_compare_quote_versions_612946.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_compare_quote_versions_612946.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3c28707afdca65261655b38b8d44e7f89805e3441b9d1d9ed8dece02a565610
description: You can compare versions of a quote on a Quote record.
products:
  - Insurance
release: "264"
---
# Compare Quote Versions

You can compare versions of a quote on a Quote record.

1. Click the **Version History** tab.
2. Select at least two versions that you want to compare. You can compare up to three versions at a time. You can also compare versions of the quote to the existing policy by selecting **Compare to Policy**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    A star next to the quote name indicates the most recent version.
3. Click the **Compare Versions** button.
4. Review the side-by-side view of the selected versions. Expandable accordion elements contain the details of the quote and each insured item.
    
    To resolve errors about missing fields when comparing versions of a quote to an existing policy, edit the field sets used by Version History:
    
    - For the Quote object, the `QuoteCompareDetails` field set.
    - For the Insurance Policy object, the `Ins_ComparePolicyHeader` field set.
    
    From Object Manager, find and select the appropriate object. Go to **Field Sets**, and then click the field set. Drag the missing fields from the object palette and drop them into the **In the Field Set** container.
5. Click the details or an insured item to show a breakdown of the differences between quote versions.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    An orange asterisk after the label indicates line items that are different between versions.