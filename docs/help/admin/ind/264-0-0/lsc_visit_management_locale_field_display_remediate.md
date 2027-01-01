---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c3a49aaa1c4cad4a91a92e43f02fe53749475a45526ef6f3fe107006568dcf5
title: Resolve Field Display Issues Caused by Unsupported Locale Variants
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_locale_field_display_remediate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_locale_field_display_remediate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 143f5bc13e8b6666579638eab36850636322559d79cb604a1a2b9fba1729f9bf
description: Restore field visibility on the Visit Engagement page. Update the user's locale from an unsupported variant to a standard locale.
products:
  - Life Sciences
release: "264"
---
# Resolve Field Display Issues Caused by Unsupported Locale Variants

Restore field visibility on the Visit Engagement page. Update the user's locale from an unsupported variant to a standard locale.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d262099e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d262099e66 ">To resolve field display issues:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d262099e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select the affected user.
3. On the user detail page, select **Edit**.
4. In the **Locale** field, replace the unsupported locale variant with the standard locale.
    
    For example, replace **English (Ireland, EURO)** with **English (Ireland)**.
5. Select **Save**.
6. Ask the user to log out and log back in for the change to take effect.
    
    You don't need to generate the metadata cache when switching between already supported locales.

After you update the locale, the affected fields appear correctly on the Visit Engagement page in the desktop site.