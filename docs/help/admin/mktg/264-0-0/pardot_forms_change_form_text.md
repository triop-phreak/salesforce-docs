---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0bbf872cecbc679b5b1bb7b326828a75bff1e28d424b68d090a59702b58add8c
title: Change Form Font Styles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_forms_change_form_text.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_forms_change_form_text.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14796c4ec04474fd82cb8eaabd1b33ef85b1288f831aa075aadc8f41b84065c9
description: You can change your form’s font by adding code to your layout template. If your form is on a landing page that you created in Account Engagement, add the code to the landing page’s layout template.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Change Form Font Styles

You can change your form’s font by adding code to your layout template. If your form is on a landing page that you created in Account Engagement, add the code to the landing page’s layout template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71500e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71500e59 ">To edit layout templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71500e59 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

Replace EXAMPLE with your font style information, and add this code to the layout template’s `<head>` tag.

```html
<style type="text/css">
  #pardot-form {
  color:#EXAMPLE !important;
  font-family:EXAMPLE !important;
  font-size:EXAMPLE !important;
  }
  </style>  
```