---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dde5d7da9a81f0344798c6a98f31821d0042812c9986f9b9dcdebacccfc602d1
title: Create Preference Forms with Apex
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pref_center_create_form.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pref_center_create_form.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9037a6b8c911c80b3636882d74f1c94eaaa9ae666424447e7bede193bd8e0db
description: Use the Preference Builder to configure a preference form by selecting elements to populate onto a blank workspace.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Create Preference Forms with Apex

Use the Preference Builder to configure a preference form by selecting elements to populate onto a blank workspace.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15480e27">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15480e27 ">To use Preference Manager:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15480e27 ">ManagePreferenceManager</td>
          </tr>
        </tbody>
      </table>

To create a preference form:

1. On the Preference Manager dashboard, under Preference Manager, click **Forms**.
2. Click **New Form**, then select the Apex method option.
3. In the Details panel, enter a name and optional description for your form.
    
    ![Steps 3, 4, and 5 in Pref Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/data_protection_and_privacy/images/privacy_pref_center_details.png)
    
    These details help you identify the forms on your dashboard (1).
4. Select the Apex class that you want to use (2).
5. Enter the success and error messages that you want the user to see when they submit a preference form (3).
6. Under Configuration Home in the Sections panel, click **Add Section**.
7. In the Details panel, enter a title for the section. The section title automatically populates in the middle panel.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_note.png)
    
    Note If no title is required, leave the section title blank. The section title appears as Untitled Section in the Sections panel, but it isn’t visible in the form.
8. In the Sections panel, under your section name, click **Add Component**. Choose a property type for the component.
9. In the Details panel, enter an optional title for the component that appears in the form. Each component also requires a name that’s used for the form metadata and that isn’t visible to users.
    
    ![Mock data in component details panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/data_protection_and_privacy/images/pref_center_component_details.png)
10. Customize your form with as many sections and components as you want. For example, this email preference form has checkbox options for types of emails, an unsubscribe option, and a button to save changes.
    
    ![Example Preference Form](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/data_protection_and_privacy/images/pref_center_form_example.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_note.png)
    
    Note For the Checkbox, Picklist, and Radio button components, enter a value for each group option. Then use Apex to update the consent record.

When you’re done building your form, click **Save** or **Save & Publish**. You can also publish the form at any time from the Preference Manager dashboard.