---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4db4ad6c44f84ee1122e7bcaa44068616cbc5c75d6c4465ae29c765dcc2a3c0c
title: Require Field Input to Ensure Data Quality
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/fields_about_universally_required_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.fields_about_universally_required_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0d5943c7bd37efa81781bd01581a90decdbcdd1fe2e3613673a6dd44a70c336
description: Improve the quality of data that users enter in Salesforce by creating universally required fields.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Require Field Input to Ensure Data Quality

Improve the quality of data that users enter in Salesforce by creating universally required fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and
            Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>,
              <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and
              <strong>Database.com</strong> Editions
            </p>
            <p style="margin-bottom:0;">Connect Offline, Salesforce for Outlook, the Self-Service
              portal, Web-to-Lead, and Web-to-Case aren’t available in <strong>Database.com</strong></p>
            <p style="margin-bottom:0;">.</p>
          </td>

        </tr>
      </tbody>
    </table>

A universally required field is a custom field. It must have a value whenever a record is saved within Salesforce, the Lightning Platform API, Connect Offline, Salesforce for Outlook, the Self-Service portal, or automated processes, such as Web-to-Lead and Web-to-Case. Making a field required on a page layout or through field-level security ensures that users must enter a value. Making a field required universally gives you a higher level of data quality beyond the presentation level of page layouts.

You can make these types of custom fields universally required:

- Currency
- Date
- Date/Time
- Email
- Master-Detail Relationship (always required)
- Number
- Percent
- Phone
- Picklist
- Text
- Text Area
- URL

To make a custom field universally required, select the **Required** checkbox when defining the custom field.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note You must specify a default value for required campaign member custom fields.

If you make a user field universally required, you must specify a default value for that field.

Relationship group members don’t support universally required fields.

- **[Considerations for Universally Required Fields](https://help.salesforce.com/s/articleView?id=platform.fields_universally_required_field_considerations.htm&release=264.0.0&type=5)**  
    A universally required field is a custom field. It must have a value whenever a record is saved within Salesforce, the Lightning Platform API, Connect Offline, Salesforce for Outlook, the Self-Service portal, or automated processes such as Web-to-Lead and Web-to-Case. Review the following considerations before making your custom fields universally required.