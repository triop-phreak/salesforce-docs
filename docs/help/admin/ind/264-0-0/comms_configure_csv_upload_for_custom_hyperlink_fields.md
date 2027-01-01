---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1522ce3a70876b68571c20ebc945dd205cbcdec866ba7f2f5c37b3e0891a183
title: Configure CSV Upload for Custom Link Fields (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_csv_upload_for_custom_hyperlink_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_csv_upload_for_custom_hyperlink_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74793404aa2cd6ba77b374f709fda5c6c87fa297207b6a962571afd9ce5e0875
description: Enable the population of custom link fields in quote member records via CSV file upload by adding the field to the relevant field set.
products:
  - Communications
release: "264"
---
# Configure CSV Upload for Custom Link Fields (Managed Package)

Enable the population of custom link fields in quote member records via CSV file upload by adding the field to the relevant field set.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102145e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102145e82 ">To configure Location and Subscriber tables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102145e82 ">Communications Cloud Admin</td>

          </tr>
        </tbody>
      </table>

Make sure that the custom URL field is created. See [Create a Custom URL Field for Quote Member (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_custom_url_field_for_quote_member.htm&release=264.0.0&type=5 "To store and display clickable links in Location or Subscriber tables within Enterprise Sales Management, create a custom field of the URL data type on the Quote Member object.").

This configuration is specific to enabling CSV uploads for the link field.

For CSV uploads to correctly populate your custom link field, an administrator must first add the field to the appropriate field set on the Quote Member object.

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. Click **Quote Member**, and then click **Field Sets**.
3. Click **Edit** next to the field set used for uploads (for example, Member Upload Location).
4. Drag your custom URL field from the palette into the In the Field Set section.
5. Save your changes.