---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3d054eac5b2ecf86e35337e377658303e6ff1cb3c540b11cac0634eebb3ed4a
title: Configure Fields in Volunteers for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/v4s_config_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.v4s_config_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a31dc072d5c627d70e7ee630b385979420002fc0501ae9f5bd427be478f68d30
description: Customize and configure fields in Volunteers for Salesforce to fit the needs of your organization.
products:
  - Nonprofit
release: "264"
---
# Configure Fields in Volunteers for Salesforce

Customize and configure fields in Volunteers for Salesforce to fit the needs of your organization.

- **[Configure Fields on the Volunteers Wizard Page](https://help.salesforce.com/s/articleView?id=sfdo.v4s_config_fields.htm&release=264.0.0&type=5)**  
    The Volunteers Wizard displays a group of Campaign fields including Status, Type, and Start and End Dates. If you want users to fill out different standard or custom fields from the Campaign object, edit the `VolunteersWizardFS` field set that controls which fields the wizard displays.
- **[Configure Fields on the Mass Edit Volunteer Hours Page](https://help.salesforce.com/s/articleView?id=sfdo.v4s_config_fields.htm&release=264.0.0&type=5)**  
    The Mass Edit Volunteer Hours page displays a group of Volunteer Hours fields including Hours Worked, Number of Volunteers, and Start Date. To let users fill out different standard or custom fields from the Volunteer Hours object, edit the `MassEditVolunteerHours` field set that controls which fields the page displays.
- **[Configure Fields on the Find Volunteers Page](https://help.salesforce.com/s/articleView?id=sfdo.v4s_config_fields.htm&release=264.0.0&type=5)**  
    The Find Volunteers page displays certain Contact fields in two places: the Criteria section, and in the table of found volunteers. To change what options users have in the Criteria section so they can search different standard or custom fields from the Contact object, edit the `VolunteersFindCriteriaFS` field set. To change the fields that users see in search results, edit the `VolunteersFindFS` field set.

## Configure Fields on the Volunteers Wizard Page

The Volunteers Wizard displays a group of Campaign fields including Status, Type, and Start and End Dates. If you want users to fill out different standard or custom fields from the Campaign object, edit the `VolunteersWizardFS` field set that controls which fields the wizard displays.

![Fields in the Volunteers Wizard controlled by the VolunteersWizardFS field set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/volunteers_wizard_fields_in_field_set.png)

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/resources-product/images/setup.png), then click **Setup**.
2. Click the Object Manager tab.
3. In the list of objects, click **Campaign**.
4. Click **Field Sets**.
5. Click **VolunteersWizardFS**.
6. Review the field set contents and update fields as needed.
    - Add fields by dragging and dropping them into the In the Field Set box.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_note.png)
        
        Note The Volunteers Wizard page can display only Campaign fields. Add fields from that object only, even though the field set editor lets you drag fields from related objects.
    - Remove fields by hovering over the field and clicking the Delete icon.
    - Reorder fields by dragging and dropping.
    - Make fields required by hovering over the field and clicking the Tools icon.
7. **Save** your changes.

If you want to verify your changes, simply click the Volunteers Wizard tab in Volunteers for Salesforce.

## Configure Fields on the Mass Edit Volunteer Hours Page

The Mass Edit Volunteer Hours page displays a group of Volunteer Hours fields including Hours Worked, Number of Volunteers, and Start Date. To let users fill out different standard or custom fields from the Volunteer Hours object, edit the `MassEditVolunteerHours` field set that controls which fields the page displays.

![Fields on the Mass Edit Volunteer Hours page controlled by the MassEditVolunteerHours field set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/mass_edit_vols_fields_in_field_set.png)

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/resources-product/images/setup.png), then click **Setup**.
2. Click the Object Manager tab.
3. In the list of objects, click **Volunteer Hours**.
4. Click **Field Sets**.
5. Click **MassEditVolunteerHours**.
6. Review the field set contents and update fields as needed.
    - Add fields by dragging and dropping them into the In the Field Set box.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_note.png)
        
        Note The Mass Edit Volunteer Hours page can display only Volunteer Hours fields. Add fields from that object only, even though the field set editor lets you drag fields from related objects.
    - Remove fields by hovering over the field and clicking the Delete icon.
    - Reorder fields by dragging and dropping.
    - Make fields required by hovering over the field and clicking the Tools icon.
7. **Save** your changes.

If you want to verify your changes, navigate to the Volunteer Hours related list on a Volunteer Job or Volunteer Shift, then click **Mass Edit Volunteer Hours**.

## Configure Fields on the Find Volunteers Page

The Find Volunteers page displays certain Contact fields in two places: the Criteria section, and in the table of found volunteers. To change what options users have in the Criteria section so they can search different standard or custom fields from the Contact object, edit the `VolunteersFindCriteriaFS` field set. To change the fields that users see in search results, edit the `VolunteersFindFS` field set.

Search criteria fields (1) are determined by the `VolunteersFindCriteriaFS` field set. Search results fields (2) are determined by the `VolunteersFindFS` field set.

![Search criteria fields and search result fields are determined by the VolunteersFindCriteriaFS and VolunteersFindFS field sets, respectively](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/find_volunteers_field_sets_annotated.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_note.png)

Note If you're looking at the Find Volunteers page and the picklist fields are blank, it's likely that picklist values aren't specified for Contact record types. To configure those picklists, from Setup, go to the Record Types section for Contact, and edit the Picklists Available for Editing for all Contact record types.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/resources-product/images/setup.png), then click **Setup**.
2. Click the Object Manager tab.
3. In the list of objects, click **Contact**.
4. Click **Field Sets**.
5. Click **VolunteersFindCriteriaFS**.
6. Review the field set contents and update fields as needed.
    - Add fields by dragging and dropping them into the In the Field Set box.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_note.png)
        
        Note The Find Volunteers page can display only Contact fields. Add fields from that object only, even though the field set editor lets you drag fields from related objects.
    - Remove fields by hovering over the field and clicking the Delete icon.
    - Reorder fields by dragging and dropping.
    - Make fields required by hovering over the field and clicking the Tools icon.
7. **Save** your changes.
8. Repeat these steps for the `VolunteersFindFS` field set to change which fields are displayed in search results.