---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3dd242083db7c3b121205a141c498d1498c8c5bca85c76961687b0082f29a28
title: Assign Page Layouts to New Treasury Service Record Type (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_assign_treasury_service_page_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_assign_treasury_service_page_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0879961429307d674e2cdf00d082350615c0f4b8c87844b6c07676020795f22
description: The Financial Account object includes the new Treasury Service record type to support commercial banking needs. This record type has a customized page layout that provides an optimal display of the record type information. This customized page layout is available to the Relationship Manager by default and can be added to other profiles as needed.
products:
  - Financial Services
release: "264"
---
# Assign Page Layouts to New Treasury Service Record Type (Managed Package)

The Financial Account object includes the new Treasury Service record type to support commercial banking needs. This record type has a customized page layout that provides an optimal display of the record type information. This customized page layout is available to the Relationship Manager by default and can be added to other profiles as needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

Follow these steps to assign the custom page to other profiles.

1. From Setup, open **Object Manager**.
2. Open Financial Account and then click **Record Types** (1).
3. Click **Page Layout Assignment** (2) and then **Edit Assignment**.
    
    ![Page Layout Assignment button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/commercial_banking/fsc_admin_treasury_service_page_layout.PNG)
4. For the Treasury Service record type, select the cell for the profile to which the page layout is to be added.
5. In Page Layout To Use, select **Financial Account (Treasury Service) Layout**.
6. Save your changes.