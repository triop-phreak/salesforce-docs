---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2881273bf43b5d612b6c0b2d0698c76302264a2d79af7fa5588b80684ef4d94
title: Verify Access for a Particular Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/checking_field_accessibility_for_a_particular_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.checking_field_accessibility_for_a_particular_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ceabb158d0d278d7436015c703809c701bcf90c570ace1a9759b4b7e6d57c781
description: See whether access to a field is restricted and at what level—record type, user profile, or field.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Verify Access for a Particular Field

See whether access to a field is restricted and at what level—record type, user profile, or field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41730e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41730e79 ">To view field accessibility:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41730e79 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. Navigate to the fields area of the appropriate object.
    
    For Knowledge validation status picklists, from Setup, enter Validation Statuses in the Quick Find box, then select **Validation Statuses**.
2. Select a field and click **View Field Accessibility**.
3. Confirm that the field access is correct for different profiles and record types.
4. Hover over any field access setting to see whether the field is required, editable, hidden, or read only based on the page layout or field-level security.
5. Click any field access setting to change it.

To verify field accessibility by a specific profile, record type, or field, from Setup, enter Field Accessibility in the Quick Find box, then select **Field Accessibility**. From this page, choose a particular tab to view and then select whether you want to check access by profiles, record types, or fields.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note In this user interface, you can’t check access for permission sets.

#### See Also

- [What Determines Field Access?](https://help.salesforce.com/s/articleView?id=platform.customize_fieldaccess.htm&release=264.0.0&type=5 "Several factors control whether users can view and edit specific fields in Salesforce. You can control users’ access to fields at the record type, user, or field level.")