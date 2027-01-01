---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6764d002458bc7aa82e2dd7fb78ac96e39699047551a7e920f196134f166a28
title: Energy Attribute Certificate Credits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_allocate_energy_attribute_certificate_credits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_allocate_energy_attribute_certificate_credits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0bc6baf1050ebb2e8aee34da6d34672ad623d9d878db612a5534391df2bd5e78
description: These high-level steps are required to allocate your energy attribute certificate credits to energy use.
products:
  - Net Zero
release: "264"
---
# Energy Attribute Certificate Credits

These high-level steps are required to allocate your energy attribute certificate credits to energy use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Net Zero Cloud Starter or Growth license</td></tr></tbody></table>

![Steps to allocate energy attribute certificate credits](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_energy_attribute_certificate_process_flow.png)

1. A corporate buyer identifies clean energy projects that generate renewable energy and purchase energy attribute certificates.
2. You [create clean energy project](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_clean_energy_projects.htm&release=264.0.0&type=5 "Create a record for the clean energy project that supplies electricity from a renewable energy source.") records for the projects that supply electricity from renewable energy sources.
3. You [create energy attribute certificate purchase](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_energy_attribute_certificate_purchases.htm&release=264.0.0&type=5 "Add a record for an energy attribute certificate purchase, and store the terms of the agreement.") records to store information about the terms of engagement and the delivery type of the energy attribute certificates.
4. You [create energy attribute certificate credit](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_energy_attribute_certificate_credits.htm&release=264.0.0&type=5 "Create a record for an energy attribute certificate credit to store information about the purchase and its status. When you allocate an energy attribute certificate, Net Zero Cloud updates the remaining available credits.") records related to the purchase of energy attribute certificates.
5. You [allocate energy attribute certificate credits](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_allocate_energy_attribute_credits.htm&release=264.0.0&type=5 "Claim renewable electricity usage by allocating energy attribute credits to an energy use record. You can create up to 2,500 distribution records for an energy attribute credit record.") to claim the renewable electricity usage in stationary asset energy use records.