---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee9e90c6af82b84869b14e838657095eb875fefae615184b4553b899b7bd7ee0
title: Set Up Dependent Form Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_forms_dependent_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_forms_dependent_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29769ccf0d36f7e2822ea9b879351b5d6f1440c2fea49e57a54938cd5309bab8
description: A dependent field appears based on a value entered in another field on the form. You can create a dependent field based on any text or dropdown field. For example, you can make the State field dependent on the Country field. When a prospect selects USA for the country, the form displays the State field.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Set Up Dependent Form Fields

A dependent field appears based on a value entered in another field on the form. You can create a dependent field based on any text or dropdown field. For example, you can make the State field dependent on the Country field. When a prospect selects USA for the country, the form displays the State field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74802e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74802e56 ">To edit fields on a form:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74802e56 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the form for editing.
2. Go to Step 2: Fields.
3. Click the pencil icon next to the field you want other fields to depend on.
4. Click the **Dependent** tab.
5. Select **Display other fields in this form based on the value of this field**.
6. For **When this field equals**, enter the value that displaying dependent field is based on.
7. From the **Show this field** dropdown, select a field.
8. To add more fields, click **\+ Add Another**.
9. Save your changes.