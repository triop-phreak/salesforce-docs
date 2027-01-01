---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67342cac5a1d68dc8918e1fde061f8f9a255a67c6f557f809eb0a65a5bec43e5
title: Add a Highlights Panel to the Console in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/customize_layoutcustomize_highlights_panel.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.customize_layoutcustomize_highlights_panel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4e3781a44ddafe78978f758513c5ed6f11afdbfd2b9d2b00d9f595fd3cc6116
description: The highlights panel is a customizable table of up to four columns at the top of every primary tab in a console. It helps users see key information at a glance.
products:
  - Salesforce Platform
  - Service Cloud
  - Sales Cloud
release: "264"
---
# Add a Highlights Panel to the Console in Salesforce Classic

The highlights panel is a customizable table of up to four columns at the top of every primary tab in a console. It helps users see key information at a glance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10035e41">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10035e41 ">To customize page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10035e41 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Service Cloud User OR Sales
                Console</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10035e41 ">To view page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10035e41 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

A highlights panel can include any standard or custom fields that have already been added to a page layout. Each panel can have a minimum of one column of fields and a maximum of four columns. Each column can have one or two fields in top or bottom positions.

When users see a highlights panel, top fields appear in bold and in a larger font than bottom fields. Users can only see fields that they have permission to view—otherwise fields appear blank. When both fields appear blank in a column, the column appears blank.

To display highlights panels in a console, you must turn them on.

1. Edit any page layout and click **Layout Properties**.
2. Check Highlights Panel, and click **OK**.
3. Click **Save**