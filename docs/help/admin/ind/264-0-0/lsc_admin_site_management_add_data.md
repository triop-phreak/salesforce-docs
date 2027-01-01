---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95c5959012d9a6501f3ccf2047d27ad288638a75eb396e805255a156d15f0e9c
title: Data for Site Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_site_management_add_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management_add_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa1e56c39a2ae65d8d14bd9604c83a3d48cef9592ba526d52c94e4338439957d
description: Site Management uses data from various objects within your Salesforce org. After you search for sites and investigators, Site Management gets you the information that’s available in the relevant objects in the org.
products:
  - Life Sciences
release: "264"
---
# Data for Site Management

Site Management uses data from various objects within your Salesforce org. After you search for sites and investigators, Site Management gets you the information that’s available in the relevant objects in the org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

To make the search results significant, enter values in the Participates in Research Study field on the Healthcare Provider object and the Research Studies Conducted field on the Healthcare Facility object. Data Processing Engine uses these fields to filter the search results for sites and investigators.

#### See Also

- [_Salesforce Help_: Site Management Data Model and Permissions](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management_data_model_permissions.htm&release=264.0.0&type=5 "The Site Management data model lays the foundation for the Site Management feature.")