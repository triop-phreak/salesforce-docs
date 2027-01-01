---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d60c4be137f14ee05d510bffb743677bd1aa3cf9e4f4d173e5e6aa7ae5f9914d
title: Create a Coverage Benefit Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_create_coverage_benefit_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_coverage_benefit_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c195ca59503df011f2c462df434a9b0e20d69e418f182bc5bc63ea4905c3ff82
description: Create a coverage benefit item record that ties a specific member and coverage benefit together, so you can define the individual benefits that a coverage benefit provides.
products:
  - Life Sciences
release: "264"
---
# Create a Coverage Benefit Item

Create a coverage benefit item record that ties a specific member and coverage benefit together, so you can define the individual benefits that a coverage benefit provides.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d242818e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d242818e66 ">To create a coverage benefit item:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242818e66 ">
              <p>Manage Financial Assistance Program permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud
                Starter permission set OR Health Cloud Foundation permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

If the pharmacy benefits of the prescribed drug are already verified, then instead of creating a coverage benefit item, update the Active field of the existing coverage benefit item record to **True**.

Here are the steps to create a coverage benefit item.

1. From the App Launcher, find and select **Coverage Benefit Items**.
2. Click **New**.
3. Enter a name for the Coverage Benefit Item.
4. Select the member.
5. Select the coverage benefit.
6. Select **Active**.
7. Save the changes.