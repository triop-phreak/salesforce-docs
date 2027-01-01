---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b612d4381c120f71c0bc3c708bb7edf2344bee5bd2e17fba86e52e2b42879cca
title: Update Person Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_update_person_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_update_person_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 403bc232f9f72ef80c19bc98d53c79d74a45a8afc42746593b9c436345f74902
description: Journey Builder updates person accounts using the Account activity.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Update Person Accounts

Journey Builder updates person accounts using the Account activity.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note This legacy activity can appear in old journeys but is no longer available as an option for new journey activities. Use the Object activity, Campaign activity, or Convert Lead activity when creating journeys.

1. Drag the Account activity onto the Journey Builder canvas.
2. Click **Configure**.
3. Using the Create or Update option, follow steps 1–3 at Account. Journey Builder attempts to retrieve the Person Contact ID of the Account record and uses the mapper under Account Management to look up the field if it isn’t found in Marketing Cloud Engagement.
4. Select an option to designate what happens if more than one account match is found.
    
    Multiple matching accounts can be found when the Account record's external ID isn’t unique.
5. To observe the active assignment rule, select Assignment Rules.
6. Click **Next**.

To complete activity configuration, follow the remaining steps at Account.