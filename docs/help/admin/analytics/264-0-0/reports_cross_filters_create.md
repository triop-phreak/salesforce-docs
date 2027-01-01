---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12e46399e4b5f6a325e8640d674ba7235411968a409c2a78cfaa5061264d89fc
title: Create a Cross Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_cross_filters_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_cross_filters_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4bc23725350e5d7ea9bfa656645fd446733c5ab2b9b59cd30787792dffaac748
description: Use cross filters to include or exclude records in your report results based on related objects and their fields.
products:
  - Cross Cloud
release: "264"
---
# Create a Cross Filter

Use cross filters to include or exclude records in your report results based on related objects and their fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d60755e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60755e81 ">To add edit, or delete a cross filter in private reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60755e81 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Create and Customize Reports </dd>

              </dl>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60755e81 ">To add edit, or delete a cross filter in private and public reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60755e81 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">
                  <p style="margin-bottom:0;">Report Builder OR Report Builder (Lightning Experience)</p>
                </dd>

              </dl>
            </td>

          </tr>
        </tbody>
      </table>

![Video icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_helpicon_video.png) Watch a video: [![Watch video demo icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/resources-global/_corporate/images/play_btn.png)How to Use Cross Filters (Lightning Experience)](https://salesforce.vidyard.com/watch/aQ6RWvyPmFNP44brnAp8tf)

To see which accounts have escalated cases, create an accounts report and add a cross filter. Set the cross filter to show accounts with cases. Then, filter cases for status equals escalated.

Cross filters are available in both Lightning Experience and Salesforce Classic. Cross filters that you create in Lightning Experience work in Salesforce Classic, and vice versa.

The steps for creating a cross filter are a little different depending on whether you’re using Lightning Experience or Salesforce Classic. Follow the instructions based on whether you’re using the Lightning Experience or the Salesforce Classic report builder.

1. In Lightning Experience, edit or create a report.
2. From the FILTERS tab, click **![the more actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/resources-global/_corporate/images/dropdown.png)** | **Add Cross Filter**.
3. Choose whether to show your primary object **with** or **without** a secondary object. Then, choose the secondary object.
4. Click **Apply**.
5. Optionally, to add a filter to the secondary object, click **Add Secondary Object Filter**, where Secondary Object is the name of the secondary object.
    1. Choose a field from the secondary object.
    2. Specify an operator and values for the secondary object filter.
    3. Click **Apply**.
6. Click **Save**.

The report filters based on the primary-secondary object relationship and any additional filters on the secondary object.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note In Lightning Experience, although cross filters still filter the report, they don’t appear in the Filters panel on the report run page. If you have permission to edit a report, you can view cross filters in the report builder.

#### See Also

- [Example: Multiple Cross Filters and a Subfilter](https://help.salesforce.com/s/articleView?id=analytics.reports_cross_filters_both.htm&release=264.0.0&type=5 "Use cross filters to filter a report by an object's child objects using both WITH and WITHOUT conditions. For example, filter a report to show accounts that have cases but don’t have activities.")
- [Example: Use WITH in Cross Filters](https://help.salesforce.com/s/articleView?id=analytics.reports_cross_filters_with.htm&release=264.0.0&type=5 "Use cross filters to filter a report by an object's child objects using WITH conditions. For example, filter a report to show just accounts with cases.")
- [Example: Use WITHOUT in Cross Filters](https://help.salesforce.com/s/articleView?id=analytics.reports_cross_filters_without.htm&release=264.0.0&type=5 "Use cross filters to filter a report by an object's child objects using WITHOUT conditions. For example, filter a report to show just contacts without activities.")

## Create a Cross Filter in the Salesforce Classic Report Builder

1. Edit or create a report.
2. From the Filters pane, click **Add** | **Cross Filter**.
3. Select a parent object from the dropdown list. Your choice determines which related objects you see in the child object list.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_tip.png)
    
    Tip In report types based on Campaigns, the parent object can be the secondary object in the report type. For example, in a "Campaigns with Leads" report, the parent object can be Campaigns or Leads.
4. Choose with or without.
5. Select a child object from the dropdown or search by its name. The dropdown list contains all eligible child objects of your selected parent object.
6. Optionally, to add filters on the secondary object, add subfilters:
    1. Click **Add Secondary Object Filter**, where Secondary Object is the name of the secondary object.
    2. Select a field. The fields are determined by the child object in the cross filter. For example, if your cross filter is Accounts with Cases, you can use case fields for your subfilter.
    3. Choose a filter operator.
    4. Enter a value.
7. Click **OK**.
8. Click **Save**.