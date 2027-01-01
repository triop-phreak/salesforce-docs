---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82047cef8d2ebc2fc8395277d7c462301434b06c0928129f5166bc3934e08dae
title: Customize Labels and Translations for the Channel Menu
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/embedded_menu_labels.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.embedded_menu_labels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 465930e01a667a386613e3cfe963c6729bbf06e32d7519f66fc2ae897f65561f
description: Customize the text that appears in the channel menu on your website or Experience Cloud site. You can use the existing default labels or create custom labels for your menu header and channel names. Additional steps are required for translated labels.
products:
  - Service Cloud
release: "264"
---
# Customize Labels and Translations for the Channel Menu

Customize the text that appears in the channel menu on your website or Experience Cloud site. You can use the existing default labels or create custom labels for your menu header and channel names. Additional steps are required for translated labels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.embedded_menu_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86503e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86503e61 ">To set up a channel menu:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86503e61 ">Customize Application AND Modify Metadata</td>

          </tr>
        </tbody>
      </table>

Here’s a side-by-side comparison of a channel menu before and after light branding. The button and header background colors were changed in Branding. The Header text and Menu Item text was changed in Labels.

![Side-by-Side comparison of Channel Menu before and after customizing the header and menu item labels.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/channel_tools/channel_menu_labels.png)

1. From Setup, enter Channel Menu in the Quick Find box and select **Channel Menu**.
2. Click the name of the channel menu you want to edit.
3. In the Labels section, click **Edit**.
4. To change your default names, select **All** in the Label Group and **Standard** in Label Type.
5. Enter your custom label text for each default label.
6. Save your work before moving to a new Label Group or Label Type.
7. Your updated labels appear in the Preview window.
    
    ![Edit page for Channel Menu labels.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/channel_tools/channel_menu_labels_2.png)
8. Click **Finish**.

If you don’t see the language you need in the Language field for your labels, add and activate languages for translation on the Translation Language Settings page in Setup.

The translation function isn't available in single-language Salesforce orgs. In addition, the admin must authorize a logged-in user to translate labels in a specific language.