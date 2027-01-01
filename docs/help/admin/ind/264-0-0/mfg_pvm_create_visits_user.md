---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9117c1f2a5744a2dd216119d30d364905543abbc8cd6174ae482ee61160bc12e
title: Create a Visit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_pvm_create_visits_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_pvm_create_visits_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a735a9b96128c3cb82d4ed173033b1c55c987d30b7611d420802d2f42e964096
description: Create a visit and assign a field rep to the intended visit location such as a distribution center, a customer’s office, or a supplier’s warehouse.
products:
  - Manufacturing
release: "264"
---
# Create a Visit

Create a visit and assign a field rep to the intended visit location such as a distribution center, a customer’s office, or a supplier’s warehouse.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14093e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14093e66 ">To create visits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14093e66 ">
              <ul>
                <li>Partner Visit Management permission set</li>

                <li>Create access on Visit</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Visits**.
2. Click **New**.
3. Click the down arrow under Place, select **Locations** or **Addresses**, then select the required record.
4. Select a visit priority.
    - High
    - Medium
    - Low
5. For Account, select the account of the distributor.
6. Enter the start and end date and time.
    
    The actual time can vary based on the real-time activity of the field rep.
7. For Context, select one of these type of records.
    - Sales Agreement
    - Advanced Account Forecast Set Use
    - Advanced Account Forecast Set Partner
    - Account Manager Targets
    - Manufacturing Program
    - Rebate Program
8. Provide special instructions to the field rep, if any.
    
    For example, sales managers can ask a rep to solicit feedback on a new product while at a dealer’s location.
9. Click the down arrow under Visitor, select **Service Resource**, then select a field rep.
10. Save your changes.
    
    ![A visit record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/pvm_visit.png)