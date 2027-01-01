---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ad61ae1aa4f512683181cde755c40c9e55001bda5b7bb90286444c2c0b80f06
title: Search All Text Fields in Macros
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/macros_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.macros_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c02919accdf3d208729da2bbc5c3615c14e7dc8e8541e3ef145d31b64cdf3fa
description: Expand the scope of macros search so that support reps can quickly find macros by searching for keywords contained in a macro’s text fields.
products:
  - Service Cloud
release: "264"
---
# Search All Text Fields in Macros

Expand the scope of macros search so that support reps can quickly find macros by searching for keywords contained in a macro’s text fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24598e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24598e55 ">To create, edit, and delete page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24598e55 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

For example, suppose that a support rep wants to find a macro where the description is “Return Policy - 30 days.” The support rep could search for “return policy” and see all macros that contain that phrase.

If this setting is enabled, support reps can search for macros across all text fields in the macro instructions. If this setting isn’t enabled, support reps can search for keywords only in the macro’s title and description fields.

To let support reps search all text fields:

1. From Setup, enter Macros in the Quick Find box, then select **Macro Settings**.
2. Click **Edit**.
3. Select **Search all macro text fields**.
4. Click **Save**.