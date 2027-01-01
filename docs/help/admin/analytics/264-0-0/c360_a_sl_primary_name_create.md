---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2453c29736eedab5151f41bfd3413bf19097db7c425efc2d5e0b88610dbcb89
title: Set a Primary Name Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_primary_name_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_primary_name_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6804a813c0d55a2f422ed1ec40185068de819626cec9206020b23a04b970e542
description: "Before setting the Primary Name Field, think about:"
products:
  - Data 360
release: "264"
---
# Set a Primary Name Field

Before setting the Primary Name Field, think about:

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d15276e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15276e63 ">To create a primary name field:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15276e63 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
              <p>AND</p>
              <p style="margin-bottom:0;">Semantic Models object</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, on the Semantic Layer tab, select the semantic model.
2. In the Semantic Model Builder, click the table or logical view to open its metadata.
3. Identify the field that you want to set as the Primary Name Field. In the action menu next to its name, click **Edit Properties**.
4. In the Primary Name field, select the requested field or start typing its name to find it.
5. **Apply** your change.

You can **Reset** to the default field, or change your setting, after considering the applications on the Analytics Agent answers.