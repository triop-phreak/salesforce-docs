---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d3e5345c9c5f9489b3c243db450e2bcd3539d037c4c34e238c94f7997b183ed
title: Prerequisites for Using Product Registration Prebuilt App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_productregistration_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_productregistration_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ae1ea1955a94352678559c11328b9bee82caf6660b6e52b761a7238c96b8ef6
description: Review these prerequisites before you deploy and use the Product Registration prebuilt app.
products:
  - Manufacturing
release: "264"
---
# Prerequisites for Using Product Registration Prebuilt App

Review these prerequisites before you deploy and use the Product Registration prebuilt app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- To register an asset from a list of available products, create Product records.
- To review standard warranties and assign additional warranties, create Warranty Term and Product Warranty Term records.
- To use the Product Registration prebuilt app on an Experience Cloud site, external users must have the Partner Community or the Customer Community Plus license. Since standard sharing is available with only Customer Community Plus and Partner Community licenses, the Product Registration prebuilt app doesn’t work for external users with the Customer Community license. See [Share CRM Data in an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_sharing_CRM_data_cheatsheet.htm&type=5&language=en_US).