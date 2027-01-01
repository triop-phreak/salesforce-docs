---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 320e4c6bbd625356a8c5a74d7f8d137aeab7010ddc25d8f040b2be9191a7d51f
title: Stay Compliant with EFSTA Fiscalization Rules Without Disrupting Sales
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_pos_efsta_multi_mode_auth.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_efsta_multi_mode_auth.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f50dd1d161510296aff10b19f0d3562d042298b32264a4eac8e949e06365b39
description: Adapt to EFSTA’s updated authentication requirements and keep fiscalizing orders at every register. With EFSTA multi-mode authentication, POS devices send the store and register details that EFSTA now requires. In multi-mode stores, each Electronic Fiscal Register (EFR) can also use its own authentication URL.
products:
  - Cross Cloud
release: "264"
---
# Stay Compliant with EFSTA Fiscalization Rules Without Disrupting Sales

Adapt to EFSTA’s updated authentication requirements and keep fiscalizing orders at every register. With EFSTA multi-mode authentication, POS devices send the store and register details that EFSTA now requires. In multi-mode stores, each Electronic Fiscal Register (EFR) can also use its own authentication URL.

**Where:** This change applies to Point of Sale.

**How:** In CMS, go to **Integrations | Fiscalization**. Edit the configuration and configure the **Authentication URL** field.

![The Authentication URL field in the EFSTA fiscalization configuration in CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/commerce/rn_comm_pos_efsta_auth_url.png)

#### See Also

- [_Salesforce Help:_ Set Up EFSTA Cloud EFR in Point of Sale CMS (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_efsta_cloud_efr_setup.htm&language=en_US)