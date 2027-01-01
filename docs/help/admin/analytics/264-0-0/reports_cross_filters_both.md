---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 946d700349054f542a5c0aa192c02ba037cd7bbebf3a9c208d559be911098d1c
title: "Example: Multiple Cross Filters and a Subfilter"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_cross_filters_both.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_cross_filters_both.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3a6cafbe9e29494eb8fe96df7b73d9236bf4a1622d380c33ab49d6b16407e38
description: Use cross filters to filter a report by an object's child objects using both WITH and WITHOUT conditions. For example, filter a report to show accounts that have cases but don’t have activities.
products:
  - Cross Cloud
release: "264"
---
# Example: Multiple Cross Filters and a Subfilter

Use cross filters to filter a report by an object's child objects using both WITH and WITHOUT conditions. For example, filter a report to show accounts that have cases but don’t have activities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d34598e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34598e78 ">To add edit, or delete a cross filter in private reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34598e78 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Create and Customize Reports </dd>

              </dl>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34598e78 ">To add edit, or delete a cross filter in private and public reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34598e78 ">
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

Say you’re a salesperson who wants to see which customer accounts have unresolved escalations because you want to ensure that your support team takes care of them.

Find Accounts with Escalated Cases and without Activities in the Lightning Experience Report Builder

1. Edit or create a report based on the Accounts report type.
2. Click **![the more actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/resources-global/_corporate/images/dropdown.png)** | **Add Cross Filter**.
3. From the Show Me dropdown, select **Accounts**.
4. From the Operator dropdown, select **with**.
5. From the Secondary Object dropdown, select **Cases**.
6. Click **Apply**.
    
    The report now shows Accounts that have Cases.
7. Refine the cross filter so that the report shows Accounts that have Escalated Cases:
    
    1. Click **Add Cases Filter**.
    2. Select **Status**.
    3. Select **Escalated**.
    4. Click **Apply**.
    
    Now, add another cross filter so that the report shows only Accounts without Activities.
8. Click **![the more actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/resources-global/_corporate/images/dropdown.png)** | **Add Cross Filter**.
9. From the Show Me dropdown, select **Accounts**.
10. From the Operator dropdown, select **without**.
11. From the Secondary Object dropdown, select **Activities**.
12. Click **Apply**.
13. Click **Save**.

Find Accounts with Escalated Cases and without Activities in the Salesforce Classic Report Builder

1. Edit or create a report based on the Accounts report type.
2. From the Filters pane, click **Add** | **Cross Filter**.
3. From the Primary Object dropdown (left of the operator), choose **Accounts**.
4. From the operator dropdown, choose **with**.
5. From the Secondary Object dropdown (right of the operator), choose **Cases**.
6. Refine the cross filter so that the report shows Accounts that have Escalated Cases:
    1. Click **Add Cases Filter**.
    2. From the Case Field dropdown, select **Status**.
    3. From the Operator dropdown, select **equals**.
    4. From the picklist lookup, enter or select **Escalated**.
7. Click **OK**.
    
    Now, add another cross filter so that the report shows only Accounts without Activities.
8. From the Filters pane, click **Add** | **Cross Filter**.
9. From the Primary Object dropdown (left of the operator), choose **Accounts**.
10. From the operator dropdown, choose **with**.
11. From the Secondary Object dropdown (right of the operator), choose **Cases**.
12. Click **Save**.

When you run the report, it includes only customer accounts with escalated cases and without activities.

#### See Also

- [Create a Cross Filter](https://help.salesforce.com/s/articleView?id=analytics.reports_cross_filters_create.htm&release=264.0.0&type=5 "Use cross filters to include or exclude records in your report results based on related objects and their fields.")