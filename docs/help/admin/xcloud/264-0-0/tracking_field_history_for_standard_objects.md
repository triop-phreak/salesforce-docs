---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad816c7950e473677e342ab8a0cd5218873afb7485d0a0d1c664d0744895addd
title: Track Object Field History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/tracking_field_history_for_standard_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.tracking_field_history_for_standard_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 327e91bdae4ddd1ca797fb551ebca87c7b961763b384e6523e9a35240276f82d
description: Turn on field history tracking for standard or custom objects in the field history tracking settings. Changes made to a field are added to the History related list of an object. You can monitor changes to business critical fields, or audit text fields for values that might require extra security, privacy, or access controls.
products:
  - Security
release: "264"
---
# Track Object Field History

Turn on field history tracking for standard or custom objects in the field history tracking settings. Changes made to a field are added to the History related list of an object. You can monitor changes to business critical fields, or audit text fields for values that might require extra security, privacy, or access controls.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note  For objects that do not support retention policies, the retention setting displays as  N/A.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic, Lightning Experience, and the Salesforce
              app</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Essentials</strong>,
                <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
                <strong>Developer</strong>, and <strong>Database.com</strong> Editions
              </p>
              <p style="margin-bottom:0;">Standard Objects aren’t
                available in <strong>Database.com</strong> Edition</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76922e91">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76922e91 ">To define which fields are tracked:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76922e91 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

If you use both business accounts and person accounts, keep in mind that:

- Field history tracking for accounts applies to both business and person accounts, so you can track a maximum of 20 fields for both types of accounts together.
- Field history tracking excludes the changes made to a person's contact record.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Field History Tracking**.
2. To select the object whose fields you want to track, click **View** for the object.
3. Select **Enable** {OBJECT\_NAME} History.
    
    For example, Enable Account History.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_tip.png)
    
    Tip When you enable tracking for an object, customize your page layouts to include the object’s history related list.
4. Select the updates that you want to track:
    
    - Both existing and new values modifications: Select those fields under Track old and new values.
    - Multi-select picklist and large text field value updates only: Select the fields under Track changes only.
    
    You can select a combination of up to 20 standard and custom fields per object. For accounts, this limit includes fields for both business accounts and person accounts.
    
    You can’t track these fields:
    
    - Formula, roll-up summary, or auto-number fields
    - Created By and Last Modified By
    - Fields that have the AI Prediction checkbox selected
    - Expected Revenue field on opportunities
    - Master Solution Title or the Master Solution Details fields on solutions. These fields appear only for translated solutions in organizations with multilingual solutions turned on.
5. Save your changes.
    
    Salesforce tracks history from the date and time that you turn on the tracking.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)
    
    Note If Apex references one of an object’s fields, you can’t turn off field history tracking for that object.
    
    Field history tracking supports custom objects in managed packages. However, if the package developer updates the package field history settings, Salesforce doesn’t update those settings during package upgrades.

When you no longer want to track field history, turn off the feature by deselecting the fields.

#### See Also

- [Field History Tracking Overview](https://help.salesforce.com/s/articleView?id=xcloud.tracking_field_history.htm&release=264.0.0&type=5 "Select certain fields to track and show field history in an object history list. When Field Audit Trail is turned off, Salesforce retains field history data for up to 18 months, and up to 24 months via the API. If Field Audit Trail is turned on, Salesforce retains field history data until you manually delete it. The retention values serve as reminders and field history data can be deleted at any time. Field history tracking data does not count against storage limits.")