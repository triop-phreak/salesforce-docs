---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f112846d8bc83c863f9f1e7daa57e57ad6ce804dacbb23fbaa503251d824546
title: Create a Coverage Benefit Item Limit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_create_coverage_benefit_item_limit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_coverage_benefit_item_limit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5159b936b65ae64e3bddebb709fa5a279c11842acb2eb2c9594dacf961266942
description: Create a coverage benefit item limit record to set the care limit type and applied limit, such as a Copay amount, for a coverage benefit item.
products:
  - Life Sciences
release: "264"
---
# Create a Coverage Benefit Item Limit

Create a coverage benefit item limit record to set the care limit type and applied limit, such as a Copay amount, for a coverage benefit item.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26526e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26526e66 ">To create a coverage benefit item limit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26526e66 ">
              <p>Manage Financial Assistance Program permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud
                Starter permission set OR Health Cloud Foundation permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Coverage Benefit Item Limits**.
2. Click **New**.
3. Enter a name for the coverage benefit item limit.
4. Select the coverage benefit item.
5. Select the care limit type.
6. In the **Applied Limit** field, enter the Copay amount if the Care Limit Type is Copay.
7. Save the changes.