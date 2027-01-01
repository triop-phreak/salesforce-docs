---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4dc83eae028a87285cd3fb03cb02710de5255a64a64983118f5bb079bbe11fd9
title: Configure Column Components in a Gift Entry Grid Template in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_configure_column_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_configure_column_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3c442d2dde213ebe33c18980de285dd6a051dae826c438f9a021a261b367b02
description: Set up a component column to use custom Lightning web components for display and edit behavior in your Gift Entry Grid template.
products:
  - Education Cloud
release: "264"
---
# Configure Column Components in a Gift Entry Grid Template in Education

Set up a component column to use custom Lightning web components for display and edit behavior in your Gift Entry Grid template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d148861e43">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d148861e43 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d148861e43 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
                and <strong>Developer</strong> Editions with Education Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d148861e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d148861e92 ">To configure column components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d148861e92 ">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education
                  Cloud Full Access permission set</a></p>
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

- **[Example: Use a Custom Component to Match and Populate Data](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_custom_component_to_match_and_populate_data.htm&release=264.0.0&type=5)**  
    Create a custom component that overrides the Donor column from the default template with a barcode option. When a user enters a value in the edit component, the system looks for a matching value in a custom Bar Code object. If a match is found, values from that record populate other columns in the Gift Entry Grid.