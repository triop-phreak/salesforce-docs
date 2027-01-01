---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c72a0a97db20881d6d1ba192f4f3807bcbcb372845d11936b0c6a895f9f3e3e
title: Subscribers on a Suppression List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_subscribers_on_suppression_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_subscribers_on_suppression_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9789abfe9e817cfd92211b3941d38157d829cf88f9f38055c2961081cae303b7
description: Marketing Cloud Engagement lets you add subscribers to a suppression list in Email Studio via an Automation Studio import activity, SOAP Web Services API, or the import wizard in Email Studio Suppression List. The subscriber must be imported without a status column. Subscribers can also add themselves to public suppression lists via their subscriber center. When a subscriber uses a one-click unsubscribe, the subscriber is added to the suppression list. The subscriber remains on the list, data extension, or publication list with a status of Unsubscribed.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Subscribers on a Suppression List

Marketing Cloud Engagement lets you add subscribers to a suppression list in Email Studio via an Automation Studio import activity, SOAP Web Services API, or the import wizard in Email Studio Suppression List. The subscriber must be imported without a status column. Subscribers can also add themselves to public suppression lists via their subscriber center. When a subscriber uses a one-click unsubscribe, the subscriber is added to the suppression list. The subscriber remains on the list, data extension, or publication list with a status of Unsubscribed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note If a subscriber is imported into a suppression list with the status of Unsubscribed, this action results in an inactive record being added to a suppression list. If the subscriber being imported exists in an active status, they’re no longer visible in the suppression list and are deactivated from the list.