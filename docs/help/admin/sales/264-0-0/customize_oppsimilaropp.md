---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: caed0c635dfcaef6a61a23fbe2fce6d40e6ab38812e82d830ad1c9d35844516f
title: Enable and Configure Similar Opportunities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/customize_oppsimilaropp.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.customize_oppsimilaropp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d9f125d8156fd79a7fbceea5889c76f11b1e98bcb43bc4f04aacfb302594a22
description: Allow users to find Closed - Won opportunities that match the attributes of an opportunity they're currently working on, so they can quickly access information that can help them close their deals.
products:
  - Sales Cloud
release: "264"
---
# Enable and Configure Similar Opportunities

Allow users to find Closed - Won opportunities that match the attributes of an opportunity they're currently working on, so they can quickly access information that can help them close their deals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>All</strong> Editions in orgs activated
                before Summer ’09</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions in orgs activated after
                Summer ’09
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58302e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58302e78 ">To enable and configure similar
              opportunities:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58302e78 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note

- Searches are constructed as OR statements. Therefore, Closed/Won opportunities must match only one criterion to be considered similar. For best search results, include multiple search terms.
- When deciding which opportunity fields to display in the Similar Opportunities related list, be aware that users see all the fields, regardless of sharing rules or permissions.

1. From Setup, enter Similar Opportunities in the Quick Find box, then select **Similar Opportunities**.
2. Click **Edit**.
3. Select Enable Similar Opportunities.
4. Select the fields or related lists that you want Similar Opportunities searches to match against, and then click **Add**.
5. Select the fields to display in the Similar Opportunities related list.
6. Click **Save**.
7. Make sure that the Similar Opportunities related list is included in the opportunity page layout.