---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32489459a6fd8e2b6daf66babf33d77b54139ce181ab62dacaeb1e68a344386f
title: Configure the View Inspection History Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_inspection_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_inspection_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 202a90e3be307d21db8369ae6792e3fb56ca6e00acd20c2511660714f642fa26
description: Use the Inspection History component to show constituents the details of inspections associated with their business.
products:
  - Public Sector
release: "264"
---
# Configure the View Inspection History Page

Use the Inspection History component to show constituents the details of inspections associated with their business.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78551e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78551e60 ">To create visits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78551e60 ">Public Sector Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78551e60 ">To rename a label:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78551e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

With the Inspection History component, constituents can track activities related to inspections of their business on your Experience Cloud site. The Inspection History component shows information about why an inspection was scheduled, the inspector's observations from the visit, and any violations or enforcement actions for the constituent to address.

The Licenses And Permits Experience Cloud template that comes with Public Sector includes a View Inspection History page with the component. If you use the template for your site, you're all set. If desired, you can customize the labels of many of the fields that appear in the Inspection History component, including for violation enforcement actions and regulatory code violations.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_important.png)

Important Changes that you make to violation enforcement action and regulatory code violation field names for the Inspection History component also change the field names as they appear on object record pages in Public Sector.

1. From Setup, in the Quick Find box, enter User Interface, and then select **Rename Tabs and Labels**.
2. Click **Edit** for the Regulatory Code Violations or Violation Enforcement Actions object.
3. Click **Next**.
4. Enter new field labels, and save your changes.

The changes take effect on your site the next time you publish an update.

#### See Also

- [Rename Object, Tab, and Field Labels](https://help.salesforce.com/s/articleView?language=en_US&type=5&id=sf.customize_rename.htm)