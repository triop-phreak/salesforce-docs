---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67161db1aa3b4f4b518b2d52e10cf7d5b7955eb2f6aef6ae55f300dd067cc308
title: Disable Field History Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/tracking_field_history_disabling.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.tracking_field_history_disabling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45897e08f8beb48267880dd54ff1d6c7d55e32dab75a60e9168cf7b80166ff1a
description: You can turn off field history tracking from the object’s management settings.
products:
  - Security
release: "264"
---
# Disable Field History Tracking

You can turn off field history tracking from the object’s management settings.

### Required Editions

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100385e89">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100385e89 ">To define which fields are tracked:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100385e89 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note If Apex references one of an object’s fields, you can’t disable field history tracking for that object.

1. From the management settings for the object whose field history you want to stop tracking, select **Fields & Relationships**.
2. Click **Set History Tracking**.
3. Deselect the tracking you want to disable.
    - To disable field history tracking for all fields, click **Deselect all fields**.
    - To disable field history tracking for individual fields, deselect those fields.
4. Save your changes.
    
    The History related list is automatically removed from the associated object’s page layouts.

When you disable field history tracking on a standard object, you can still report on its history data up to the date and time that you disabled tracking. When you disable field history tracking on a custom object, you can no longer report on its field history.

#### See Also

- [Field History Tracking Overview](https://help.salesforce.com/s/articleView?id=xcloud.tracking_field_history.htm&release=264.0.0&type=5 "Select certain fields to track and show field history in an object history list. When Field Audit Trail is turned off, Salesforce retains field history data for up to 18 months, and up to 24 months via the API. If Field Audit Trail is turned on, Salesforce retains field history data until you manually delete it. The retention values serve as reminders and field history data can be deleted at any time. Field history tracking data does not count against storage limits.")