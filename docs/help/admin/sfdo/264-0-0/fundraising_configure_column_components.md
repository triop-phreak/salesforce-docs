---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f46d64ef9a45391ebd969bbaef59babbf4c2fea2669e2fcb570a7e51bbd94a9
title: Configure Column Components in a Gift Entry Grid Template in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_configure_column_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_configure_column_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbc122d8d6f03368b8ed42158bfc1fef2d0d0ed1220c11f728ccd9fd95ea020c
description: Set up a component column to use custom Lightning web components for display and edit behavior in your Gift Entry Grid template.
products:
  - Nonprofit
release: "264"
---
# Configure Column Components in a Gift Entry Grid Template in Nonprofit

Set up a component column to use custom Lightning web components for display and edit behavior in your Gift Entry Grid template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25256e43">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d25256e43 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d25256e43 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions with Nonprofit Cloud
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d25256e89">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25256e89 ">To configure column components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25256e89 ">
              <p style="margin-bottom:0;" dir="ltr">FundraisingAccess permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Display Columns, for the column that you want to configure, click **Edit column**.
2. Select **Component** as the column type.
3. Enter a column label.
4. From Cell Display Component, select a Lightning web component that represents your display component.
5. From Cell Edit Component, select a Lightning web component that represents your edit component.
6. From Field API Name, select a field to map to your Lightning web component.
7. Save your changes.

- **[Example: Use a Custom Component to Match and Populate Data](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_custom_component_to_match_and_populate_data.htm&release=264.0.0&type=5)**  
    Create a custom component that overrides the Donor column from the default template with a barcode option. When a user enters a value in the edit component, the system looks for a matching value in a custom Bar Code object. If a match is found, values from that record populate other columns in the Gift Entry Grid.