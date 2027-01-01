---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2537d6779836824898e4cedadd00e6d9286c8a9c0449571f1f178d31218a00d3
title: Update Apex Code and Flows for Changed Sharing Recalculation Behavior (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_customization_apex_sharing_ru.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_customization_apex_sharing_ru.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a280df0e099f293517e87869aa805dc3fc9204016531507078799db90f906860
description: To optimize performance after large-scale updates to groups or roles, Salesforce now performs some sharing recalculations asynchronously. If Apex code and flows require that share records be updated immediately, the code and flows can break when this release update is enforced. Update Apex classes, tests, and flows that update group membership or roles if they rely on synchronous sharing recalculation. This update is available starting in Spring ’26.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Update Apex Code and Flows for Changed Sharing Recalculation Behavior (Release Update)

To optimize performance after large-scale updates to groups or roles, Salesforce now performs some sharing recalculations asynchronously. If Apex code and flows require that share records be updated immediately, the code and flows can break when this release update is enforced. Update Apex classes, tests, and flows that update group membership or roles if they rely on synchronous sharing recalculation. This update is available starting in Spring ’26.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Professional, Enterprise, Performance, Unlimited, and Developer editions.

**When:** Salesforce enforces this update in Spring ’27. To get the major release upgrade date for your instance, go to [Trust Status](https://status.salesforce.com/), search for your instance, and click the maintenance tab.

**How:** Review the release update in Setup for information on identifying and fixing your Apex code and flows. Only some Salesforce orgs are affected by this change, so we recommend reviewing the criteria outlined in the first step before starting the remaining testing.

#### See Also

- [_Knowledge Article_: Asynchronous Sharing Recalculation After Group Membership or Role Changes](https://help.salesforce.com/s/articleView?id=005103630&type=1&language=en_US)