---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57a13c4adcd1b4b4440822122ac4b20f81d82a54796efcc482f6854848bfbbe6
title: Update Producer for Multiple Accounts or Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_producer_split_update_multiple.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_producer_split_update_multiple.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c8760a2d2057f81c54f518a12e3501242c9f34c8a3d38b1bdbc292d54df64f3
description: Replace an existing producer for the accounts and policies with a new producer.
products:
  - Insurance
release: "264"
---
# Update Producer for Multiple Accounts or Policies

Replace an existing producer for the accounts and policies with a new producer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88232e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88232e72 ">To update producer for multiple accounts or policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88232e72 ">Insurance Commissions Management and Insurance Brokerage User</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Accounts** or **Insurance Policies**, and then select the account or policy for which you want to add an Insurance Benefits Eligibility definition.
2. In the list view of the Producer Role Assignment related list, enter the name of the producer that you want to replace in the search box.
    
    All the accounts and policies that are assigned to that producer appear.
3. Select the accounts or policies for which you want to update the producer.
4. Click **Reassign Producer**.
5. Select the required values and click **Next**.
6. Review the information message and save your changes.
    
    If you have policies for which the commission is already processed, a warning message appears stating that the producer can't be reassigned for those policies.