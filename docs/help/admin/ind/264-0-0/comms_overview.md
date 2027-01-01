---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a67298a4602fc4627f9e2d5639ebf15e6a043330c736bcae9f62b41684dbf87
title: Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fd84b4338c77e714e1f7c82c573d6a1719e5b3a70b3c71351d825bf7f05e842
description: This guide provides insights on what to expect when CME MP and RC operate side by side in the same org independently, without interoperating. It covers design-time configuration, including setup, metadata, and data model, and run time behavior, including user flows, automation, and UI.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Overview

This guide provides insights on what to expect when CME MP and RC operate side by side in the same org independently, without interoperating. It covers design-time configuration, including setup, metadata, and data model, and run time behavior, including user flows, automation, and UI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition</td></tr></tbody></table>

There are two types of operating models that can be in use. Both of them have different implications.

Separate users setup: Assign Distinct CME MP only and RC only users on the app (CME MP or RC) via profile or permission set. How the boundary is enforced: Permissions enforce the boundary so that a user only reaches their app (CME MP or RC) surfaces. Strongest isolation.

Common or Shared user setup: One identity carries both apps (CME MP and RC). How the boundary is enforced: Permissions can’t enforce the boundary as it relies on app (CME MP or RC) such as scoped surfaces, the record differentiator, and validation rules. The differentiator does the heavy lifting.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note We plan to verify more co-existence scenarios in subsequent releases, beyond the initial set covered in the Winter '27 release. We’re yet to scope, MACD scenarios, and ESM [Enterprise Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_enterprise_sales_management_overview_55069.htm&language=en_US) or any other items that aren’t delivered as a part of Winter ‘27.