---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f58d2bc9af006cbc60c9e81f080f7336cdfa785d03d7bb9627e647ee728979d9
title: Configure Volunteer Skills and Availability Picklists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/v4s_setup_config_skills_availability.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_config_skills_availability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3388516cd2e7a4a7d91e35a539d20913e6b80959ac837d29b5485d7674076cff
description: The Volunteer Skills picklist provides sample skills that volunteers offer. The Volunteer Availability picklist offers sample time periods. Leads, Contacts, and Volunteer Jobs all make use of these picklists. Update the values to match your organization's unique volunteering profile and availability times.
products:
  - Nonprofit
release: "264"
---
# Configure Volunteer Skills and Availability Picklists

The Volunteer Skills picklist provides sample skills that volunteers offer. The Volunteer Availability picklist offers sample time periods. Leads, Contacts, and Volunteer Jobs all make use of these picklists. Update the values to match your organization's unique volunteering profile and availability times.

For both the Lead and Contact objects, update picklist values for these fields, as needed:

- Volunteer Skills
- Volunteer Availability

As an example, we will show you how to update the Volunteer Skills picklist values.

1. In Setup, click the **Object Manager** tab.
2. From the list of objects, select the object that you're updating. For example, click **Lead**.
3. Click **Fields & Relationships**.
4. Click the field that you're updating. For example, click **Volunteer Skills**. (If you don't see this field, click **View All** to expand the field list, and page forward until it's visible.)
5. In the Values section, click **Del** to remove unused picklist values, and click **New** to add values. For example, we add two new skills, Food prep and Bartending, each on its own line.
    
    ![Add new picklist values to the Volunteer Skills field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/add_skills_picklist_values.png)
    
    After saving your additions, they're added as Values for Volunteer Skills.
    
    ![Newly added Volunteer Skills picklist values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/skills_picklist_values_added.png)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_important.png)

Important If you change values for Lead, remember to make the same changes for Contact (and vice versa) so that users see the same set of choices for both.

If you update Volunteer Skills picklist values for Lead or Contact, also update the corresponding values for the Skills Needed field on the Volunteer Job object.

1. In Setup, click the **Object Manager** tab.
2. From the list of objects, select **Volunteer Job**.
3. Click **Fields & Relationships**.
4. Click **Skills Needed**.
5. In the Picklist Values section, make the options match the Volunteer Skills options that you've specified for Leads and Contacts.
6. **Save** your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_note.png)

Note You may be tempted to update the Days of Week and Weekly Occurrence fields on the Volunteer Recurrence Schedules and Job Recurrence Schedules to match the Volunteer Availability picklist. **Do not update the Days of Week and Weekly Occurrence fields.** The System Scheduler relies on the existing values in those fields to generate recurrence schedules properly.