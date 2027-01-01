---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13fae9a0bc389d6609d01275056e6f602f22cd53e9d0ddebcc472b2d96efc0d2
title: Update Apex Code and Flows for Changed Sharing Recalculation Behavior (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sharing_apex_recalc.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sharing_apex_recalc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8deef60101e63f0e2058e9bc9546ccb846ece8a97772fc3bc9e6307b23d2489
description: To optimize performance after large-scale updates to groups or roles, Salesforce now performs some sharing recalculations asynchronously. If Apex code and flows require that share records be updated immediately, the code and flows can break when this release update is enforced. Update Apex classes, tests, triggers, and flows that update group membership or roles if they rely on synchronous sharing recalculation. This update was first available in Spring ’26.
products:
  - Cross Cloud
release: "264"
---
# Update Apex Code and Flows for Changed Sharing Recalculation Behavior (Release Update)

To optimize performance after large-scale updates to groups or roles, Salesforce now performs some sharing recalculations asynchronously. If Apex code and flows require that share records be updated immediately, the code and flows can break when this release update is enforced. Update Apex classes, tests, triggers, and flows that update group membership or roles if they rely on synchronous sharing recalculation. This update was first available in Spring ’26.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Professional, Enterprise, Performance, Unlimited, and Developer editions.

**When:** Salesforce enforces this update in Spring ’27. To get the major release upgrade date for your instance, go to [Trust Status](https://status.salesforce.com/), search for your instance, and click the maintenance tab.

**How:** Review the release update in Setup for information on identifying and fixing your Apex code and flows. This update affects your org only if all of the following are true:

- Your org has large data volumes and a very high ownership data skew. For example, a single user owns hundreds of thousands of records of the same object.
- Your org has Apex code or flows that modify group membership or roles.
- Your org has Apex code or flows that rely on the immediate availability of updated share records after updates to groups or roles.

If your org doesn't meet all of these criteria, asynchronous sharing recalculation is less likely to affect your Apex code and flows, and you may not need to take further action.If your org meets all of these criteria, test and update your Apex code and flows before Salesforce enforces this update in Spring '27.

#### See Also

- [_Knowledge Article_: Asynchronous Sharing Recalculation After Group Membership or Role Changes](https://help.salesforce.com/s/articleView?id=005103630&type=1&language=en_US)