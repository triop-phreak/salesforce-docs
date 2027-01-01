---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6c15b7791b6a68b6f27db610ffca111b5e91309c1a48e6222816ffd148794bd
title: Assign Object Permissions for Referral Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_referral_management_assign_object_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_assign_object_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 313359b0bcd3b79c8af5aad06166605ed8e7ad98f812eed6891d80b0439fe045
description: To set up and configure Referral Management in your Salesforce org, assign the required object permissions.
products:
  - Financial Services
release: "264"
---
# Assign Object Permissions for Referral Management

To set up and configure Referral Management in your Salesforce org, assign the required object permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d305406e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d305406e68 ">To assign object permissions: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d305406e68 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Click the profile that you plan to edit.
3. Click **Edit**.
4. Go to Administrative Permissions, and select **View Setup and Configuration**.
5. Under Standard Object Permissions, locate these objects and assign permissions according to the profiles.
    
       
    | Profile | Task | Object | Permissions |
    | --- | --- | --- | --- |
    | Referral Admin | Creates and manages referral intake configurations. Sets up referral assignment rules and defines their evaluation order. | Referral, Party Profile, Account | Read, Create, Edit, and Delete |
    | Referrer | Identifies a financial need during a client interaction and submits a referral to connect the client with the right specialist. | Referral, Party Profile, Account | Read, Create, Edit, and Delete |
    | Receiver (Catcher) | Receives routed referrals, reviews the client's full context, and addresses their specific financial needs. | Referral, Party Profile, Account | Read, Create, Edit, and Delete |