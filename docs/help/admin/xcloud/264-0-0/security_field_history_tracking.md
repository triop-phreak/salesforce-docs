---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29a89361b3db24120d3d70b48ef06de0328669669beb7205f5e12d0b829f9f18
title: Field History Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_field_history_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_field_history_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc89282802668dd97122b45ef3330fee7e9a5a61840ad5ad64a21f5f860b3518
description: To maintain an audit trail of who changed what and when, use Field History Tracking. Select the standard and custom object fields to track.
products:
  - Security
release: "264"
---
# Field History Tracking

To maintain an audit trail of who changed what and when, use Field History Tracking. Select the standard and custom object fields to track.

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
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note

User Field History Tracking is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

See [Field History Tracking Overview](https://help.salesforce.com/s/articleView?id=xcloud.tracking_field_history.htm&release=264.0.0&type=5 "Select certain fields to track and show field history in an object history list. When Field Audit Trail is turned off, Salesforce retains field history data for up to 18 months, and up to 24 months via the API. If Field Audit Trail is turned on, Salesforce retains field history data until you manually delete it. The retention values serve as reminders and field history data can be deleted at any time. Field history tracking data does not count against storage limits.") for additional considerations.

- **[Field History Tracking Overview](https://help.salesforce.com/s/articleView?id=xcloud.tracking_field_history.htm&release=264.0.0&type=5)**  
    Select certain fields to track and show field history in an object history list. When Field Audit Trail is turned off, Salesforce retains field history data for up to 18 months, and up to 24 months via the API. If Field Audit Trail is turned on, Salesforce retains field history data until you manually delete it. The retention values serve as reminders and field history data can be deleted at any time. Field history tracking data does not count against storage limits.
- **[Track Object Field History](https://help.salesforce.com/s/articleView?id=xcloud.tracking_field_history_for_standard_objects.htm&release=264.0.0&type=5)**  
    Turn on field history tracking for standard or custom objects in the field history tracking settings. Changes made to a field are added to the History related list of an object. You can monitor changes to business critical fields, or audit text fields for values that might require extra security, privacy, or access controls.
- **[Enable Access to History Objects for a Profile](https://help.salesforce.com/s/articleView?id=xcloud.enable_history_access_for_profiles.htm&release=264.0.0&type=5)**  
    To view the history of changes related to an object (for example, to view the history of an account or a case), include the history list field in the object’s page layout, enable field-history tracking for the object, and define object-level and field-level permissions on profiles associated with your users.
- **[Field History Tracking Examples](https://help.salesforce.com/s/articleView?id=xcloud.field_history_workflow_examples.htm&release=264.0.0&type=5)**  
    Here are some examples of field history workflows.
- **[Disable Field History Tracking](https://help.salesforce.com/s/articleView?id=xcloud.tracking_field_history_disabling.htm&release=264.0.0&type=5)**  
    You can turn off field history tracking from the object’s management settings.