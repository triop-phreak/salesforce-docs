---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca6a393b2c6bbb1878f828470432efd3699544d802081448af17db90d8a17bda
title: Localize Labels in Multilingual Orgs (Managed Package Feature)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_localize_labels.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_localize_labels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c78113840c9042d833f2f217e8ecaf7195c7f7a687636854b3c9c0b201ba8be7
description: If you have a multilingual org, use the Translation Workbench to localize the labels in the Health Cloud console. Specify languages you want to translate, create translations for customizations you’ve made, and override the labels in Health Cloud.
products:
  - Health
release: "264"
---
# Localize Labels in Multilingual Orgs (Managed Package Feature)

If you have a multilingual org, use the Translation Workbench to localize the labels in the Health Cloud console. Specify languages you want to translate, create translations for customizations you’ve made, and override the labels in Health Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49263e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49263e66 ">Create, edit, or delete custom labels:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49263e66 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49263e66 ">Create or override a translation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49263e66 ">
              <p>Manage Translation </p>
              <p>OR</p>
              <p style="margin-bottom:0;">View Setup and
                Configuration and be designated as a translator</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Labels that appear in the timeline, patient card, or card view menu can’t be translated using the Translation Workbench. Instead, you add new custom labels for the values in the language that replace the delivered English values.

Custom labels are custom text values that can be accessed from Apex classes, Visualforce pages, or Lightning components. The values can be translated into any language Salesforce supports. Custom labels enable developers to create multilingual applications by automatically presenting information (for example, help text or error messages) in a user's native language.

1. To access custom labels, from Setup, enter Custom Labels in the Quick Find box, then select **Custom Labels**.
2. Create a view that shows the labels that you want to localize.
3. Select the name of the custom label you want to translate.
4. In the Translations related list, click **New** to enter a new translation or **Edit** next to the language to change a translation. If you click **Delete**, Salesforce confirms that you want to delete, then removes the translation from the custom label.
5. Select the Language you are translating into.
6. Enter the Translation Text. This text overrides the value specified in the label's Value field when a user's default language is the translation language.
7. Click **Save**.