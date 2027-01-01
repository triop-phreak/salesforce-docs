---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef594857af7ed2ca1d1e4412774bfe03f064cf551cb8c0102cc7b1cbea37e57d
title: Cross Filter Considerations and Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_cross_filters_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_cross_filters_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44b6bb6571b1caf1691b17d987cc0e04292cdf3ad98a8d0dc69319434ff4e81b
description: As you create and work with cross filters, take note of these considerations and limits.
products:
  - Cross Cloud
release: "264"
---
# Cross Filter Considerations and Limits

As you create and work with cross filters, take note of these considerations and limits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d53092e76">User
            Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53092e76 ">To add edit, or delete a cross filter in
            private reports:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53092e76 ">
            <dl>

              <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

              <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Create and Customize Reports </dd>

            </dl>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53092e76 ">To add edit, or delete a cross filter in
            private and public reports:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53092e76 ">
            <dl>

              <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

              <dd style="padding-left:1.5rem;padding-bottom:.5rem;">
                <p style="margin-bottom:0;">Report Builder OR Report Builder (Lightning
                  Experience)</p>
              </dd>

            </dl>
          </td>

        </tr>
      </tbody>
    </table>

## Considerations

- Adding cross filters can potentially slow down your report. To avoid having the report or preview time out, limit the data returned by setting filters. For example, select My opportunities for Show and Current FQ for Range instead of viewing all opportunities for all time.
- Since the objects available in cross filters depend on the parent object of the report type you choose, consider the related child objects before selecting a report type. For example, choose the Accounts report type to filter on Accounts with Partners because Partner is a child object of Account.
- Cross filters work in conjunction with your report type selection. Cross filters have an AND relationship with the report type you select. Choosing a report type of Accounts with Partners and adding a cross filter for Accounts without Partners will yield no results.
- In Lightning Experience, although cross filters appear on the run page, you cannot change their values on the run page. If you have permission to edit a report, you can change cross filter values in the report builder.
- When you filter on a Salesforce object ID, the ID must be 15 or 18 characters in length and the ID is not case-sensitive.

## Limits

- Each report can have up to 3 cross filters.
- Each cross filter can have up to 5 subfilters.
- Filter logic doesn’t apply to cross filters.

#### See Also

- [Example: Multiple Cross Filters and a Subfilter](https://help.salesforce.com/s/articleView?id=analytics.reports_cross_filters_both.htm&release=264.0.0&type=5 "Use cross filters to filter a report by an object's child objects using both WITH and WITHOUT conditions. For example, filter a report to show accounts that have cases but don’t have activities.")
- [Create a Cross Filter](https://help.salesforce.com/s/articleView?id=analytics.reports_cross_filters_create.htm&release=264.0.0&type=5 "Use cross filters to include or exclude records in your report results based on related objects and their fields.")
- [Example: Use WITH in Cross Filters](https://help.salesforce.com/s/articleView?id=analytics.reports_cross_filters_with.htm&release=264.0.0&type=5 "Use cross filters to filter a report by an object's child objects using WITH conditions. For example, filter a report to show just accounts with cases.")
- [Example: Use WITHOUT in Cross Filters](https://help.salesforce.com/s/articleView?id=analytics.reports_cross_filters_without.htm&release=264.0.0&type=5 "Use cross filters to filter a report by an object's child objects using WITHOUT conditions. For example, filter a report to show just contacts without activities.")