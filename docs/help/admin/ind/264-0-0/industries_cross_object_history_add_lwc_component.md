---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea3ac6d7a1ebd3aa68e2623b76d9de9d72d98e75b9c2f74f366b90a40506d094
title: View Record and Related Record Changes with Cross-Object Field History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/industries_cross_object_history_add_lwc_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.industries_cross_object_history_add_lwc_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdefee8f6af55ccb96e36fcd343f712b8b235ec97688b45c4f50a507060edc16
description: Use the Cross-Object Field History Lightning web component to track and show changes across multiple related objects and fields in a single, unified view.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# View Record and Related Record Changes with Cross-Object Field History

Use the Cross-Object Field History Lightning web component to track and show changes across multiple related objects and fields in a single, unified view.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d912e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d912e74 ">To view the Cross-Object Field History component in the record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d912e74 ">
              <p>Access Actionable Relationship Center</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Cross-Object Field History User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for the reference object, go to Lightning Record Pages.
2. Select the record page, for example, Application Form.
3. Click **Edit**.
4. On the Components tab, locate the Cross-Object Field History component and drag it to the record page canvas.
5. Enter a the Graph Name, select the object relationship graph from the drop down.
6. Save your changes, and then activate the page, if necessary.

The record page's Cross-Object Field History preview shows up to 4 recent record changes for the last 3 months. To view all changes in the single view, click **View All History**.