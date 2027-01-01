---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a671e1a294028e7f7815400f7e2f3daca4c3ff3564cd770aa660d7e34e9f832
title: Create Tribute Opportunities (Honor and Memorial Donations)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_create_tribute_opportunities_honor_and_memorial_donations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_tribute_opportunities_honor_and_memorial_donations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0a0d9e8acb63214d5d6d2cb1fe672f13b61364a082cc87b0128b334f3c41fce
description: Nonprofit Success Pack enables you to capture important details about donations made in honor or in memory of someone. You can track who the donation was made in honor of, as well as who should be notified about the donation and how best to notify them.
products:
  - Nonprofit
release: "264"
---
# Create Tribute Opportunities (Honor and Memorial Donations)

Nonprofit Success Pack enables you to capture important details about donations made in honor or in memory of someone. You can track who the donation was made in honor of, as well as who should be notified about the donation and how best to notify them.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Watch the Nonprofit Salesforce How-To Series video about [Tribute Opportunities](https://www.youtube.com/watch?v=JeVLhrIWBLw).

For example, let's say Rafael Costas made a donation in honor of his niece, Sara Costas, who is a volunteer at your organization. Rafael would like you to email Sara's mom, Fiamma Costas, about the donation.

When you create the Opportunity record to track the donation, use the Tribute Information section to capture the details:

1. Select the Tribute Type. For this example, you'd select **Honor** **.**
2. Use the Honoree Contact field if the honoree is already a Contact in Salesforce or you want to track them as a Contact going forward. Otherwise, leave this field blank. In this example, since Sara is a volunteer for the organization, she already has a Contact record, so you'd find and select her Contact record here.
3. If you selected an Honoree Contact, leave the Honoree Name field blank, as Salesforce fills it in with the name of the Honoree Contact when you save the record. Otherwise, enter the Honoree Name. For this example, you'd leave the field blank.
4. If you selected an Honoree Contact, leave Honoree Information blank. Otherwise, use this field to capture details about the honoree such as address, phone, and email. For this example, you'd leave the field blank.
5. Select the Notification Preference. In this example, Rafael has asked us to email his niece's mother about his donation, so you'd select **Email**.
6. In the Notification Recipient Contact field, select the Contact who should be notified of the donation. If that person doesn't have a Contact record and you don't want to track them as a Contact, leave this field blank. For this example, since Fiamma Costas hasn't expressed interest in interacting with your organization, you'd leave the field blank. (You can always create a Contact record for Fiamma later.)
7. If you selected a Notification Recipient, leave the Notification Recipient Name blank, as Salesforce fills it in with the name from the Notification Recipient field when you save the record. Otherwise, enter the Notification Recipient Name. For this example, you'd enter Fiamma Costas.
8. In the Notification Recipient Information and Notification Recipient Email fields, enter any contact information you have about the notification recipient, such as address, phone number, and email. These fields are primarily used when there isn't a Contact record for the Notification Recipient. For this example, you'd enter Fiamma's email address in Notification Recipient Email and leave Notification Recipient Information blank.
9. In the Notification Message field, enter any message from the donor to the notification recipient about the donation.
10. If you'd like to track when you sent the notification, enter details into Tribute Notification Date and Tribute Notification Status.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Create a way for users to email tribute recipients directly from the Opportunity in Salesforce. Learn more in [Build a Flow to Notify Tribute Recipients](https://help.salesforce.com/s/articleView?id=sfdo.npsp_build_flow_notify_tribute.htm&release=264.0.0&type=5 "Create a quick way for users to email people about honor or memorial donations.").

By default, NPSP creates Opportunity Contact Roles for the Honoree Contact and Notification Recipient Contact (along with the donor and any Contact receiving soft credit). In this example, we've populated the Honoree Contact field:

![List of Opp Contact Roles: Rafael Costas as Donor, Sara Costas as Honoree](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/tribute_contact_roles.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note If you don't see these Opportunity Contact Roles, your admin may need to configure this feature. See [Add Opportunity Contact Roles](https://help.salesforce.com/s/articleView?id=sfdo.npsp_config_soft_credits.htm&release=264.0.0&type=5 "Find out more about configuring automated and manual soft credits.") for more information.