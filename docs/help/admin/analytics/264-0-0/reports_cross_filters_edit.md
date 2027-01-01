---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f2cc02312f372ea0705b5ba3cbbcf826309c55c168f7948d1dd76243c93516e
title: Edit a Cross Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_cross_filters_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_cross_filters_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 955b2cf41aad297d2c332a5389bb23be35e8fc2b370742e48f50db5770af1ac5
description: To change how a cross filter filters the primary or secondary object, edit it.
products:
  - Cross Cloud
release: "264"
---
# Edit a Cross Filter

To change how a cross filter filters the primary or secondary object, edit it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d66818e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66818e81 ">To add edit, or delete a cross filter in private reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66818e81 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Create and Customize Reports </dd>

              </dl>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66818e81 ">To add edit, or delete a cross filter in private and public reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66818e81 ">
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

Cross filters are available in both Lightning Experience and Salesforce Classic. Cross filters that you create in Lightning Experience work in Salesforce Classic, and vice versa. You can edit cross filters in either builder.

The steps for editing a cross filter are a little different depending on whether you’re using Lightning Experience or Salesforce Classic. Follow the instructions based on whether you’re using the Lightning Experience or the Salesforce Classic report builder.

Edit a Cross Filter in the Lightning Experience Report Builder

1. Edit a report.
2. From the FILTERS tab, under Cross Filters, find the cross filter you want to edit.
3. To edit the primary or secondary object, click the cross filter.
    1. From the Show Me dropdown, change the primary object.
    2. From the Operator dropdown, choose whether to show your primary object **with** or **without** a secondary object. Then, choose the secondary object.
    3. From the Secondary Object dropdown, change the secondary object.
    4. Click **Apply**.
4. To edit a subfilter on the secondary object, click the sub filter.
    1. From the Edit Filter menu, change operator and values.
    2. To change the field of the subfilter, remove the subfilter by clicking **X**. Then, add another subfilter based on the desired field.
    3. Click **Apply**.
5. To save the report, click **Save**.

Edit a Cross Filter in the Salesforce Classic Report Builder

1. Edit a report.
2. From the Filters pane, click find the cross filter you want to edit. Click **Edit**.
    1. Change primary object, operator, or secondary object.
    2. Edit subfilters by changing field, operator, and value.
    3. To delete a subfilter, click **Remove**.
    4. To add another subfilter, click **Add Secondary Object Filter**, where Secondary Object is the name of the secondary object.
3. Click **OK**.
4. To save the report, click **Save**.

The report filters based on the primary-secondary object relationship and any additional filters on the secondary object.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note In Lightning Experience, although cross filters still filter the report, they do not appear in the Filters panel on the report run page. If you have permission to edit a report, you can view cross filters in the report builder.