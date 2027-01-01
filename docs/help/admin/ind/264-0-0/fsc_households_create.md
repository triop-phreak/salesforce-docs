---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7ff29bfc331849a94e3d37c1b674029460991672955d0a303fb4682ccddc086
title: Create a Household
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_households_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_households_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55eb0297d3ec98fc2a0739e5e0d0cc9ce0a51d01a2097815ef849de1c78e7724
description: Learn how to create a household based on your org's data model setting.
products:
  - Financial Services
release: "264"
---
# Create a Household

Learn how to create a household based on your org's data model setting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d127284e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127284e68 ">To create a household: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127284e68 ">Manage Households permission</td>

          </tr>
        </tbody>
      </table>

1. From App Launcher, search and select **Accounts**.
2. Click **New Household**.
3. Click **Add Primary Member**.
4. Perform one of these steps:
    1. To add the primary member from the existing person accounts, select **From existing person accounts**, select a person account from the list, and click **Add**.
    2. To create a new primary member, select **New member**, enter the member details, and click **Save**.
5. Based on your input, the system searches for existing households that include the primary member you specified earlier. Review the list, and then complete one of these steps:
    1. To use an existing household, select it, and click **Use This Household**.
    2. To create a new household, click **Create a Household with \[Member Name\]**.
6. If you chose to create a new household, enter these details.
    1. Enter the household name.
    2. Enter the primary member relationship details, such as role of the primary member in the household, start date and end date.
    3. Specify the additional details. For example, Account Phone, Group Size, or Parent Account.
    4. Save the changes.