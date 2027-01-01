---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80fcfe5db51bb4a8aa360a17900bc060b02cf3502f50237140c5ccecb63408b8
title: Associate Business Profiles with Service Territories in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_scheduler_businessprofileterritory.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_scheduler_businessprofileterritory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 233ac94d788d07d4b7171efd44b82223a3d6be229f5eb203a326a9564755c44b
description: Link a dealer’s business profile to a service territory so that you can track the dealer’s location. The scheduling flow in Automotive Cloud identifies the business profile related to a dealer account when a user from that dealership schedules a test drive or a vehicle service appointment from the Experience Cloud site. Depending on the dealer’s service territory related to their business profile, the scheduling flow automatically detects the dealer’s location and shows only the relevant resources and time slots for that territory.
products:
  - Automotive
release: "264"
---
# Associate Business Profiles with Service Territories in Automotive Cloud

Link a dealer’s business profile to a service territory so that you can track the dealer’s location. The scheduling flow in Automotive Cloud identifies the business profile related to a dealer account when a user from that dealership schedules a test drive or a vehicle service appointment from the Experience Cloud site. Depending on the dealer’s service territory related to their business profile, the scheduling flow automatically detects the dealer’s location and shows only the relevant resources and time slots for that territory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35473e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35473e63 ">To select service territory for a business profile:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35473e63 ">Create access on Service Territory and Business Profile</td>

          </tr>
        </tbody>
      </table>

Before you get started, [create a business profile](https://help.salesforce.com/s/articleView?id=ind.auto_create_businness_profiles.htm&type=5&language=en_US) for a dealer account, and make sure your admin has added the Service Territory field on the Business Profile record page.

1. From the App Launcher, find and select **Business Profiles**.
2. Open a business profile record and go to **Details**.
3. For Service Territory, search for and select the name of the territory where the dealer operates from.
4. Click **Save**.