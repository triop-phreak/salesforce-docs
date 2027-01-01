---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9aaf0f263571ccc1202bcb88164d33fd835a64ff8109a4fe4767acfc03858c03
title: Omnistudio Requirement for Salesforce Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_requirements_two.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_requirements_two.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46e49c15e27f360c730443b52f71965ad29c1230d7c7f302079a0a793fa278ee
description: Managed packages like Omnistudio offer standard capabilities, including a template designer, server-side and client-side generation, and support with Omniscripts and Integration Procedures.
products:
  - Salesforce Document Generation
release: "264"
---
# Omnistudio Requirement for Salesforce Document Generation

Managed packages like Omnistudio offer standard capabilities, including a template designer, server-side and client-side generation, and support with Omniscripts and Integration Procedures.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Omnistudio isn't required to generate documents with token replacement. If your templates include tokens that must be replaced with actual data, you can supply that data using Context Service, which is bundled with DocGen and requires no additional license. See [Context Service for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_docgen_one.htm&type=5&language=en_US).

Omnistudio is required only if you choose to map token data using [Omnistudio Data Mappers](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_dataraptors_45587.htm&type=5&language=en_US) instead. In that case, you need either [Omnistudio (standard)](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&type=5&language=en_US)or the [Omnistudio for managed package](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_for_vlocity.htm&type=5&language=en_US), determined by the assigned permission set license (PSL).