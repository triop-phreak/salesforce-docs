---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc87ea8dd1af2b1c0dd92529a8ead8c61252085be28cef38bb2d71ee991249f5
title: Create a Template-Based Preference Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/preference_manager_create_form.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.preference_manager_create_form.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44b8db0576c4ad25703d663b5b5e666cab4b9462d12ce545a6a1c9bc8d2bbcd2
description: After you activate a consent template, turn it into a preference form.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Create a Template-Based Preference Form

After you activate a consent template, turn it into a preference form.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26884e34">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26884e34 ">To use Preference Manager:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26884e34 ">ManagePreferenceManager</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_note.png)

Note If you want to edit or delete a consent template, unpublish all preference forms made from that template.

To create a preference form from a consent template:

1. From the Preference Manager dashboard, select the Forms feature. Then click **New Form**.
2. Select the Consent Template option, then choose a consent template. If you don’t see the template that you want to use, make sure that template is activated.
    
    ![Modal to choose which template to use to create a form](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/data_protection_and_privacy/images/preference_form_choose_template.png)
3. Click **Next**. You’re taken to Preference Builder.
4. Customize your form using the Properties panel. For more information on the customization options, see [Customize Template-Based Forms in Preference Builder](https://help.salesforce.com/s/articleView?id=xcloud.preference_center_customizations.htm&type=5&language=en_US).
5. Save and publish your form in Preference Builder, or save your form and publish later from the Preference Manager dashboard.
    
    You can save multiple versions of the form and access all versions from the Preference Manager dashboard, but you can publish only one version of a preference form at a time.

After you publish, make your form accessible to customers. For instructions, see [Make Your Preference Forms Accessible](https://help.salesforce.com/s/articleView?id=xcloud.preference_center_access_forms.htm&type=5&language=en_US).