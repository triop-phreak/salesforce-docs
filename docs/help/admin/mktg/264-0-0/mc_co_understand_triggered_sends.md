---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a70775ff7c757ac8a466240bbe09faadc77ddb69b60c6e0d9abd24d76e16236f
title: Marketing Cloud Connect Triggered Sends
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_understand_triggered_sends.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_understand_triggered_sends.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6845f41df7a802effc944a10c8cc8c52282cd9638718fa3031f8fba0e509c805
description: Automatically send relevant, timely, personalized messages using triggered sends. Welcome emails to new customers or thank you notes for purchases are examples of how triggered sends are commonly used. Review important prerequisites and learn how to effectively use triggered sends with Marketing Cloud Connect for Marketing Cloud Engagement.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Marketing Cloud Connect Triggered Sends

Automatically send relevant, timely, personalized messages using triggered sends. Welcome emails to new customers or thank you notes for purchases are examples of how triggered sends are commonly used. Review important prerequisites and learn how to effectively use triggered sends with Marketing Cloud Connect for Marketing Cloud Engagement.

Create triggered sends on objects with a lookup to a Contact ID or Lead ID, or to an Account object if person accounts are enabled. After you create a trigger for each object, messages are sent each time an update or insert event occurs on the objects.

You can use many features of triggered sends within the Sales or Service Cloud.

- Create and edit triggered sends.
- View existing triggered sends across clouds.
- Review aggregate tracking data for triggered sends across clouds.
- Add subscribers to specific data extensions for more marketing opportunities. If no destination data extension is selected, the subscriber is added to the All Subscribers list in Engagement. If the user that activated the send doesn’t have access to the All Subscribers list, the contact or lead isn’t added to that list.

Before you begin…

- Acquire access to the All Subscribers list in Engagement.
- Ensure that triggered sends are enabled in Engagement.
- Set up send classifications in Engagement for triggered sends. If needed, overwrite send classifications in Marketing Cloud Connect using **Override from Name/Email Address**.
- The email associated with the triggered send must pass validation in Engagement.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_tip.png)

Tip Follow these best practices and guidelines.

- Triggered sends only work with events that occur after updates and inserts.
- To change the filter criteria or select a new email for your triggered send after creating it through Marketing Cloud Connect, update the triggered send in Sales or Service Cloud. Editing a triggered send in Engagement after creating it in Sales Cloud changes the ID associated with the triggered send, which prevents updates.
- Triggered sends use Apex code. Write and test triggers in a Salesforce developer environment, sandbox, or trial org before publishing to production.
- Triggered sends don’t support bulk updates or inserts.
- Marketing Cloud Connect is governed by SOQL query limits. Each evaluation of a triggered send uses one query toward the SOQL limit of 100 at one time. To reduce the number of queries performed, use the automateByName Apex method.
- You can execute up to 50 triggered sends within a transaction, including a bulk record update or sends that meet filter criteria for a single record.

#### See Also

- [Triggers and Order of Execution](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers_order_of_execution.htm)
- [Triggered Emails in Email Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_es_triggered_emails.htm&language=en_US)
- [Introducing Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_intro.htm)