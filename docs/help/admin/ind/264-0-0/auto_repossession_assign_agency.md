---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c925dd38f4fe989acf7cedfe121661df3b18d89f20ecff12a0ff92c3a354ef7a
title: Assign a Recovery Agency to a Repossession Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_repossession_assign_agency.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_repossession_assign_agency.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09d65a386e32dc2af08d8d79d07949b74c50721aa9d5f245b9c6ad74615bc902
description: Line up the third-party agencies that will recover a vehicle, chosen by location, rating, and current workload.
products:
  - Automotive
release: "264"
---
# Assign a Recovery Agency to a Repossession Item

Line up the third-party agencies that will recover a vehicle, chosen by location, rating, and current workload.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53218e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53218e63 ">To assign a recovery agency:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53218e63 ">Industries Repossession Management, cloned with the Repossession Specialist User
              system permission enabled (optional)</td>

          </tr>
        </tbody>
      </table>

The repossession request must be approved. Partner accounts with Business Partner Type Recovery Agency must exist. See [Recovery Agency Assignment for Repossession Items](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_agency_assignment.htm&type=5&language=en_US).

1. Open the Repossession Item record for the vehicle you want to recover.
2. On the **Repossession Item Vendors** related list, click **Assign Agency**.
3. Enter an agency name, a postal code, or both, and click **Search**.
4. Review the search results to compare agencies by name, location, rating, status, and current assignments.
5. Select the checkbox for one or more agencies to assign.
6. Click **Submit**.

Salesforce creates an active assignment for each agency you select, and the assigned agencies appear on the Repossession Item Vendors related list.