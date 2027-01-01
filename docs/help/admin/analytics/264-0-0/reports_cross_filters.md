---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9bb824bb03c5f04a09a563508951cd5211ecd9874771a522cd3f84da9ac58b0
title: Filter Across Objects with Cross Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_cross_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_cross_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 212798f7f76387424234f54065078ff79bfb3c55b59988e607a424e3a323694f
description: Use a cross filter to fine-tune your results by including or excluding records from related objects and their fields, without having to write formulas or code. You can apply cross filters by themselves, or in combination with field filters.
products:
  - Cross Cloud
release: "264"
---
# Filter Across Objects with Cross Filters

Use a cross filter to fine-tune your results by including or excluding records from related objects and their fields, without having to write formulas or code. You can apply cross filters by themselves, or in combination with field filters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d25688e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25688e78 ">To add edit, or delete a cross filter in private reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25688e78 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Create and Customize Reports </dd>

              </dl>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25688e78 ">To add edit, or delete a cross filter in private and public
              reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25688e78 ">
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

![Video icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/resources-global/_corporate/images/video.png) Watch a video: [![Watch video demo icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/resources-global/_corporate/images/play_btn.png) How to Use Cross Filters (Lightning Experience)](https://salesforce.vidyard.com/watch/aQ6RWvyPmFNP44brnAp8tf)

To see which accounts have escalated cases, create an accounts report and add a cross filter. Set the cross filter to show accounts with cases. Then, filter cases for status equals escalated.

1. **[Create a Cross Filter](https://help.salesforce.com/s/articleView?id=analytics.reports_cross_filters_create.htm&release=264.0.0&type=5)**  
    Use cross filters to include or exclude records in your report results based on related objects and their fields.
2. **[Edit a Cross Filter](https://help.salesforce.com/s/articleView?id=analytics.reports_cross_filters_edit.htm&release=264.0.0&type=5)**  
    To change how a cross filter filters the primary or secondary object, edit it.
3. **[Delete a Cross Filter](https://help.salesforce.com/s/articleView?id=analytics.reports_cross_filters_delete.htm&release=264.0.0&type=5)**  
    When you no longer need a cross filter, or a subfilter in a cross filter, delete it.
4. **[Example: Use WITH in Cross Filters](https://help.salesforce.com/s/articleView?id=analytics.reports_cross_filters_with.htm&release=264.0.0&type=5)**  
    Use cross filters to filter a report by an object's child objects using WITH conditions. For example, filter a report to show just accounts with cases.
5. **[Example: Use WITHOUT in Cross Filters](https://help.salesforce.com/s/articleView?id=analytics.reports_cross_filters_without.htm&release=264.0.0&type=5)**  
    Use cross filters to filter a report by an object's child objects using WITHOUT conditions. For example, filter a report to show just contacts without activities.
6. **[Example: Multiple Cross Filters and a Subfilter](https://help.salesforce.com/s/articleView?id=analytics.reports_cross_filters_both.htm&release=264.0.0&type=5)**  
    Use cross filters to filter a report by an object's child objects using both WITH and WITHOUT conditions. For example, filter a report to show accounts that have cases but don’t have activities.
7. **[Cross Filter Considerations and Limits](https://help.salesforce.com/s/articleView?id=analytics.reports_cross_filters_overview.htm&release=264.0.0&type=5)**  
    As you create and work with cross filters, take note of these considerations and limits.