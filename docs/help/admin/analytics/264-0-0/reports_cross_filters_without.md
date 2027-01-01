---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5c82414c6a6e5d669b63305e2ad7aa76daafc50fb40d3e15fc5d8d586e9d5f2
title: "Example: Use WITHOUT in Cross Filters"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_cross_filters_without.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_cross_filters_without.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fab760fa46ae6e56540ffe3c3e486f9f1886390e51cdcae734e16fa52e1e5cd6
description: Use cross filters to filter a report by an object's child objects using WITHOUT conditions. For example, filter a report to show just contacts without activities.
products:
  - Cross Cloud
release: "264"
---
# Example: Use WITHOUT in Cross Filters

Use cross filters to filter a report by an object's child objects using WITHOUT conditions. For example, filter a report to show just contacts without activities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d22558e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22558e78 ">To add edit, or delete a cross filter in private reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22558e78 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Create and Customize Reports </dd>

              </dl>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22558e78 ">To add edit, or delete a cross filter in private and public reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22558e78 ">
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

Let's say that you've imported a list of California accounts and you want to find which ones are missing contacts before you assign owners:

Find Accounts with Missing Contacts in the Lightning Experience Report Builder

1. Edit or create a report based on the Accounts report type.
2. Create a filter where Billing State/Province equals CA and click **OK**.
    
    Now your report shows all accounts in California. To see Californian accounts without contacts, let’s add a cross filter: Accounts without Contacts.
3. Click **![the more actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/resources-global/_corporate/images/dropdown.png)** | **Add Cross Filter**.
4. From the Show Me dropdown, select **Accounts**.
5. From the Operator dropdown, select **without**.
6. From the Secondary Object dropdown, select **Contacts**.
7. Click **Apply**.
8. Click **Save**.

Find Accounts with Missing Contacts in the Salesforce Classic Report Builder

1. Edit or create a report based on the Accounts report type.
2. Create a field filter where Billing State/Province equals CA and click **OK**.
    
    Now your report shows all accounts in California. To see Californian accounts without contacts, let’s add a cross filter: Accounts without Contacts.
3. From the Filters pane, click **Add** | **Cross Filter**.
4. From the Primary Object dropdown (left of the operator), choose **Accounts**.
5. From the operator dropdown, choose **without**.
6. From the Secondary Object dropdown (right of the operator), choose **Contacts**.
7. Click **OK**.
8. Click **Save**.

When you run the report, the results include only California accounts without an associated contact.

#### See Also

- [Create a Cross Filter](https://help.salesforce.com/s/articleView?id=analytics.reports_cross_filters_create.htm&release=264.0.0&type=5 "Use cross filters to include or exclude records in your report results based on related objects and their fields.")