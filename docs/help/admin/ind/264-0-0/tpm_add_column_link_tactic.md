---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cac18c25c0cf7697b905f9fa5a9059fae28005c56f034623a2e8b2487a202fbc
title: Add a Column to the Link Tactic Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_add_column_link_tactic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_add_column_link_tactic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ec0967a783f4579f09645b6defc333272f38bdc083fbb0c0cf26a04852322e6
description: This example explains how to add a column to the page.
products:
  - Consumer Goods
release: "264"
---
# Add a Column to the Link Tactic Page

This example explains how to add a column to the page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107131e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107131e66 ">To a column to the Link Tactic page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107131e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. Check the fieldset added to the Filtered Tactic Selection Query.
    1. In Setup, find and select **Custom Metadata Types**.
    2. For Query Definitions, click **Manage Records**.
    3. Click **Filtered Tactic Selection Query**.
    4. Ensure that the object is Tactic, the contextual object is Payment, and the fieldset is Filtered\_Tactic\_Selection\_Columns.
2. Update the Filtered\_Tactic\_Selection\_Columns fieldset of the Tactic object.
    1. From Setup, from the object manager, find and select **Tactics**.
    2. Click **Field Sets**.
    3. Click **Filtered Tactic Selection Columns**.
    4. From Available for the Field Set, drag **Amount** and drop it in In the Field Set.
    5. Save your changes.