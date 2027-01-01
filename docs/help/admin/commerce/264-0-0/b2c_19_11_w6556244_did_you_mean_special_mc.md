---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba089c71c7cbc7e5acade468e2a6d6de381089e76bf128051652365a03925b41
title: Storefront Search Considers Special Characters When Creating a Did You Mean Phrase
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_19_11_w6556244_did_you_mean_special_mc.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_19_11_w6556244_did_you_mean_special_mc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f349102c89f10484bd38697cf4f99444a29fad4d3d2186980633394e2ca8c331
description: A defect in the suggestion processor has been fixed for search phrases with special characters. When creating a Did-You-Mean phrase, the term match-type is now considered instead of just comparing the complete phrase. Previously, the whole constructed phrase was compared to the original user input that could lead to wrong results because the previous processor removed special characters.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Storefront Search Considers Special Characters When Creating a Did You Mean Phrase

A defect in the suggestion processor has been fixed for search phrases with special characters. When creating a Did-You-Mean phrase, the term match-type is now considered instead of just comparing the complete phrase. Previously, the whole constructed phrase was compared to the original user input that could lead to wrong results because the previous processor removed special characters.