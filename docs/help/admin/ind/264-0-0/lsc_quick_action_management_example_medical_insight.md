---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9e6960f8be60b93775fe426cc2e97bf94c67da42f7e03c1aa7a47f302fe66a7
title: Configure a Create Medical Insight Action on Visit Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_quick_action_management_example_medical_insight.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management_example_medical_insight.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40fe23834eec5a54bd7121d732777cfcef20290d075d7c687a84fef41c5ea189
description: Add the Create Medical Insight action to Visit Engagement to capture insights from a visit.
products:
  - Life Sciences
release: "264"
---
# Configure a Create Medical Insight Action on Visit Engagement

Add the Create Medical Insight action to Visit Engagement to capture insights from a visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29090e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29090e66 ">To configure actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29090e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

Visit Engagement actions come from the actions configured on the Account object. To add Create Medical Insight to Visit Engagement, add it to the Account page layout and turn on the Insight Settings.

1. From Setup, open **Object Manager**, select **Account**, click **Page Layouts**, and select a page layout. Drag the **Create Medical Insight** action into the **Salesforce Mobile and Lightning Experience Actions** section.
2. From the Admin Console, select **Insights**, and then select **Insight Settings**.
3. Turn on **Let users capture insights from an account record page** for the org or for a specific profile.