---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fed795aa6374f244e9b309edcd2e439d997d2501eef224fd65c812591b5a86e8
title: Set Up a Sharing Set for Complaint Intake
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_comp_mgmt_set_up_sharing_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_comp_mgmt_set_up_sharing_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ce7eaa2f9c99dabd5fa410dd3e253cc5ba34be8b24009340013ed8cbff58ea0
description: Give your Financial Services Client Portal users access to records using sharing sets. A sharing set grants portal users access to a record associated with an account or contact that matches the user’s account or contact. You can grant access to records through access mapping, which defines access for each object in the sharing set.
products:
  - Financial Services
release: "264"
---
# Set Up a Sharing Set for Complaint Intake

Give your Financial Services Client Portal users access to records using sharing sets. A sharing set grants portal users access to a record associated with an account or contact that matches the user’s account or contact. You can grant access to records through access mapping, which defines access for each object in the sharing set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, and Unlimited Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d308547e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d308547e60 ">To create or update sharing sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d308547e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **Settings**.
2. In the Sharing Sets related list, click **New** to create a sharing set.
3. Enter a label for the sharing set.
4. In the Select Profiles section, select your cloned community user profile and click **Add**.
5. Under **Select Objects**, select Account-Account Relationship, Case, Financial Account, Public Complaint, and User objects and click **Add**.
6. In the Configure Access section, configure access for the selected profile and objects.
    1. Next to Account-Account Relationship, click **Set Up**.
    2. For User, select **Account**, for Target Account-Account Relationship, select **Owner.Account**, and for Access Level, select **Read Only**.
    3. Click **Update**.
    4. Next to Case, click **Set Up**.
    5. For User, select **Account**, for Target Case, select **Owner.Account**, and for Access Level, select **Read/Write**.
    6. Click **Update**.
    7. Next to Financial Account, click **Set Up**.
    8. For User, select **Account**, for Target Financial Account, select **FinServ\_\_PrimaryOwner\_\_c**, and for Access Level, select **Read Only**.
    9. Click **Update**.
    10. Next to Public Complaint, click **Set Up**.
    11. For User, select **Account**, for Target Public Complaint, select **Account**, and for Access Level, select **Read Only**.
    12. Click **Update**.
    13. Next to User, click **Set Up**.
    14. For User, select **Account**, for Target User, select **Account**, and for Access Level, select **Read Only**.
    15. Click **Update**.
7. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note When a customer community user launches the complaint intake process from the Financial Services Client Portal, only the accounts and financial accounts for which the user is a primary owner are shown.

#### See Also

- [Create a Sharing Set](https://help.salesforce.com/s/articleView?id=platform.networks_setting_light_users.htm&type=5&language=en_US)