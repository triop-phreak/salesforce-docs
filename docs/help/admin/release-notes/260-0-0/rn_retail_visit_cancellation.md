---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7beb9fa18eb8ec5a913bb40c7dc02e2c6adb690b2c56e826107aa08c54c248a
title: Cancel Visits, Documents, and Orders on the Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_retail_visit_cancellation.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_retail_visit_cancellation.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4f8a7bfd47222a6b4ed59253ab33264b2567d858eaf1e2805d2724d0698929b
description: Give hybrid users and drivers the ability to cancel visits, orders, and delivery documents from their mobile device. Reduce manual communication when external factors, such as traffic, payment issues, or inventory problems, prevent the completion of a visit or order. Configure cancellation reason and geolocation tracking requirements to maintain audit trails for field operations.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Cancel Visits, Documents, and Orders on the Mobile App

Give hybrid users and drivers the ability to cancel visits, orders, and delivery documents from their mobile device. Reduce manual communication when external factors, such as traffic, payment issues, or inventory problems, prevent the completion of a visit or order. Configure cancellation reason and geolocation tracking requirements to maintain audit trails for field operations.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, Einstein 1, and Agentforce 1 editions with Consumer Goods Cloud Retail Execution.

**Who:**

- To set up cancellation reasons and geolocation tracking through the Consumer Goods Cloud desktop app, you need the Direct Store Delivery for Consumer Goods Cloud Offline Mobile App permission set.
- To cancel visits, orders, and documents on the Consumer Goods Cloud mobile app, drivers need the CGCloud Tour Driver permission set, OR the (CGCloud Retail Tour Driver AND CGCloud Retail User) permission sets.
- Hybrid users need all the permission sets required for the hybrid user persona. See [Permission Sets From Summer ’24](https://help.salesforce.com/s/articleView?id=ind.cg_permsets_re_from_summer24.htm&language=en_US).

**How:** In the Visit template, select **Cancel Reason Required** and **Location Capture During Cancel**. In the Order template, select **Cancel Reason Required**.

#### See Also

- [Visit Template](https://help.salesforce.com/s/articleView?id=ind.cg_admin_create_call_templates.htm&language=en_US)
- [Order Template](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_order_template.htm&language=en_US)