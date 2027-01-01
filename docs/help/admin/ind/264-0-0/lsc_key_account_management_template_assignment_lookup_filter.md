---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0339339d71c5ac662c479f872d39262ba65b42790becedc269699043ec70e245
title: Create a Lookup Filter for Action Plan Template Versions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_key_account_management_template_assignment_lookup_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_key_account_management_template_assignment_lookup_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 977fa9eb28764112ce5bce44c5b6f3b0d29dfdb5782c6cb87d94233c92166fa3
description: To find relevant action plan template versions to assign to a goal definition, create a lookup filter for the Action Plan Template Assignment's Action Plan Template Version field. When you search for an action plan template version to assign to a Goal Definition record, this setting ensures that you only see the template versions that match the filter criteria you define.
products:
  - Life Sciences
release: "264"
---
# Create a Lookup Filter for Action Plan Template Versions

To find relevant action plan template versions to assign to a goal definition, create a lookup filter for the Action Plan Template Assignment's Action Plan Template Version field. When you search for an action plan template version to assign to a Goal Definition record, this setting ensures that you only see the template versions that match the filter criteria you define.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d42914e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42914e68 ">To create a lookup filter:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42914e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the Object Manager, find and select **Action Plan Template Assignment**.
2. Select **Fields & Relationships**, and then select **Action Plan Template Version**.
3. Click **Edit**.
4. In the Lookup Filter section, click **Show Filter Settings**.
5. Add the following filter criteria.
    1. In Field, under Current Lookup, select **Action Plan Template Version** and then select **Action Plan Template Version: Status**.
    2. In Operator, select **Equal**.
    3. Enter the status value that you want to filter the template versions by.
        
        For example, enter Published.
    4. Verify that the lookup filter is active.
    5. Save your changes.