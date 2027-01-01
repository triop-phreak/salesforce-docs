---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f7258c5f24dd9c6d0aff2145e9e436e17e3156aac4909999c4f3adab5ab72ed
title: Configure Service Insights User Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_insights_user_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_insights_user_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 565892fe3e033670764f0a20bf7aabcec0c646a0ad2cd29b94001a893f3cd850
description: Next, ensure that the correct Data 360 permissions are enabled for dashboard viewers.
products:
  - Service Cloud
release: "264"
---
# Configure Service Insights User Permissions

Next, ensure that the correct Data 360 permissions are enabled for dashboard viewers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. In Setup, go to Users.
2. To let users install the Service Insights app, assign the Tableau Included App Manager permission set and Data Cloud Architect permission set.
3. For dashboard users, assign the Data Cloud user permission set, and either the Tableau Next Included App Business User or Tableau Next Limited Consumer permission set.
4. Return to Service Insights setup.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note When a data bundle is added, data cloud credit consumption starts. You can monitor the consumption from your Org62 account page or contact your Account Executive.