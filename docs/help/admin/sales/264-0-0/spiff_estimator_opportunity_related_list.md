---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d22af4429a3d16c7bea0ef639a64eae3551203b1db686f94c9f08823247791c
title: Show Salesforce Spiff Commission Data Related List in the Opportunity Details Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_estimator_opportunity_related_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_opportunity_related_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48ef7b08536bee528dbf3530648064a67b937f44f1e187c5f42781f3ac45f1a9
description: By default, the Salesforce Spiff Commission Estimator returns all opportunities except Closed Won Closed Lost opportunities. Customize the estimator to filter opportunities by other status values.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Show Salesforce Spiff Commission Data Related List in the Opportunity Details Page

By default, the Salesforce Spiff Commission Estimator returns all opportunities except Closed Won Closed Lost opportunities. Customize the estimator to filter opportunities by other status values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50259e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50259e76 ">To edit Salesforce related lists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50259e76 ">(Salesforce) Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the Object Manager in Setup, select the Opportunity object.
2. Select **Page Layouts**.
3. Select **Opportunity Layout**.
4. Select **Related Lists**.
5. Drag **Spiff Commission Data** from the available lists to the Related Lists section of the Opportunity details page.
6. Save your changes.
7. Click **Yes** in the confirmation window.

#### See Also

- [Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layout.htm&type=5&language=en_US)