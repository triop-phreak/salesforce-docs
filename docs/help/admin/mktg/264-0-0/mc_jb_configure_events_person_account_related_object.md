---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c1744b349343b817315e923c6218e8a493093677a9c11f75f9ad065c6a53406
title: Configure Events for Person Account Related Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_configure_events_person_account_related_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_configure_events_person_account_related_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c74357e6d607cbdfd4ec1470ab4cfadc80b1ea170e001116bd50ad80bc3d2dee
description: Follow these steps to fire the Journey Builder event when an object related to a Person Account is created or updated.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Configure Events for Person Account Related Objects

Follow these steps to fire the Journey Builder event when an object related to a Person Account is created or updated.

1. Drag **Salesforce Data** onto the canvas.
2. Click **Salesforce Data**.
3. Select **Salesforce Data Event**.
4. Select an object that is related to a Person Account as the source of this entry event.
5. Select to fire the event when records are created, updated, or when either action occurs.
6. Select an ID under **Who do you want to inject?**
    1. To admit the Person account, select **Account ID (PersonAccount)**.
    2. To admit a different type of user, select a different ID such as **Contact ID**, **Lead ID**, or **Owner ID**.
7. Create a filter for the object. Under Attributes, drag primary object fields into the filter pane.
8. Select data from related objects listed below the account, if necessary.
9. Expand the account fields to bring data into the journey for the contact that enters or for related objects.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note When a Person Account is created, an identical Contact record is created in the Sales and Service Cloud.

These fields are added to journey data automatically:

- The ID of the person entering the journey - if it’s a Person Account, the Person Contact ID of the Account record is added. This ID must be used to link the data extension to an attribute group.
- The contact record email address, which is added automatically to Default Channel Addresses
- The contact record email opt-out flag