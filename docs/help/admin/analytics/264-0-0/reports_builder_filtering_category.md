---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b362aacd6ea75911269a0c29340538faa52ac80c4e282e2b94a036e7800168e7
title: Filter Knowledge Reports by Category
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_builder_filtering_category.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_builder_filtering_category.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b37b7b56ad7385f457e9709cb0edb2ce0b23d25ff06ddeb638381e1a169486dd
description: Return information about entire categories and subcategories of knowledge articles with category filters.
products:
  - Cross Cloud
release: "264"
---
# Filter Knowledge Reports by Category

Return information about entire categories and subcategories of knowledge articles with category filters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: </p>
              <p>Salesforce Knowledge is available in <strong>Essentials</strong> and
                <strong>Unlimited</strong> Editions with Service Cloud.
              </p>
              <p style="margin-bottom:0;">Salesforce Knowledge is
                available for an additional cost in: <strong>Professional</strong>, <strong>Enterprise</strong>,
                <strong>Performance</strong>, and <strong>Developer</strong> Editions. For more information, contact
                your Salesforce representative.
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d22835e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22835e82 ">To add or edit a filter:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22835e82 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Create and Customize Reports <p>AND</p>
                  <p style="margin-bottom:0;">Report Builder</p>
                </dd>

              </dl>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22835e82 ">To lock or unlock filters so that users can’t edit them while viewing a report
              in Lightning Experience:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22835e82 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Create and Customize Reports <p>AND</p>
                  <p style="margin-bottom:0;">Report Builder</p>
                </dd>

              </dl>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22835e82 ">To edit a filter while viewing a report in Lightning Experience:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22835e82 ">Run Reports</td>

          </tr>
        </tbody>
      </table>

Say you have categories defined by geographic region. The root category lists countries like United States, Mexico, and Canada. Under United States, categories include individual states like Arizona, California, and Oregon. Under each state, categories include cities. Category filters have their own operators:

- **at**—Return knowledge articles in the specified category.
- **above**—Return knowledge articles above and in the specified category.
- **below**—Return knowledge articles below and in the specified category.
- **above or below**—Return all knowledge articles above, below, and in the specified category. If there is more than one root category, then the filter returns only knowledge articles that are part of the parent root category.

So with a category filter on United States below Arizona, your report returns knowledge articles about cities like Tucson and Phoenix. Or, with a category filter on United States above Arizona, your report instead excludes knowledge articles about cities in Arizona.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note Multiple category filters are evaluated with OR logic. If you have more than one filter on the same category group with different values, they must have the same operator.

Add a category filter while editing a Knowledge report.

1. From the Lightning Experience report builder, open the filter menu by clicking **![the filter icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icon_filter.png) Filters**.
2. Click **![the show more icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/resources-global/_corporate/images/dropdown.png)** | **Add Category Filter**.
    
    A category filter section appears in the filter pane.
3. Choose a category to filter by.
4. Choose an operator.
5. Click **Apply**.
6. To save and read your filtered report, click **Save & Run**.

Report data filters based on the criteria you set.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note Data category filters are only available on report types that include the Knowledge object, such as Knowledge Articles or Knowledge with Cases.