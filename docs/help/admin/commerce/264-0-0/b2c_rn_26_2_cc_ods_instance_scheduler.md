---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8623c60df52e65d6e60a1591d6c77a3fb7915a910aa6829641bbfc0653bf68ad
title: Gain Instance-Level Control Over On-Demand Sandbox Availability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_26_2_cc_ods_instance_scheduler.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_26_2_cc_ods_instance_scheduler.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b279117aa8e55ea15793ee49158cdda808bca2293947d48d2dcbcdcd8091cf5
description: For flexible and cost-effective sandbox management, create schedulers for individual on-demand sandboxes (ODS). Instance-level schedulers control when an on-demand sandbox instance stops and starts, so you can configure sandbox availability based on usage patterns. Individual instance schedulers override any realm-level schedulers.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Gain Instance-Level Control Over On-Demand Sandbox Availability

For flexible and cost-effective sandbox management, create schedulers for individual on-demand sandboxes (ODS). Instance-level schedulers control when an on-demand sandbox instance stops and starts, so you can configure sandbox availability based on usage patterns. Individual instance schedulers override any realm-level schedulers.

**Where:** This change applies to all on-demand sandboxes that you manage with Control Center for B2C Commerce.

**When:** The change is available in February 2026.

**Who:** Control Center admins or users for B2C Commerce.

**How:** On the Realm page, select an ODS entry to open the instance page. Click **Scheduler**, and then **Create Operation Scheduler**. Define a start scheduler, a stop scheduler, or both.

![ODS instance scheduler in Control Center](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/b2c_commerce_release_notes/images/26_2/b2c_rn_26_2_instance_scheduler.png)

#### See Also

- [_Salesforce Help_: On-Demand Sandbox Operation Scheduler](https://help.salesforce.com/s/articleView?id=cc.b2c_cc_ods_scheduler_intro.htm&language=en_US)