---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68bcaa6d1baf857bf4b3988defae4230d055f29280f352006b51cc2f02e25bd8
title: Create a Customer Community User Profile to Access Financial Services Client Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_create_a_customer_community_user_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_a_customer_community_user_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8533a26c935c83c07bf3544eb7e5a5ad8ac714b17bd6b9feca1b4c64b3760d61
description: To control access to the Financial Services Cloud features, create a profile for portal users with the appropriate permissions by cloning a community user profile.
products:
  - Financial Services
release: "264"
---
# Create a Customer Community User Profile to Access Financial Services Client Portal

To control access to the Financial Services Cloud features, create a profile for portal users with the appropriate permissions by cloning a community user profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Professional, Enterprise, and Unlimited editions where <span>Financial Services Cloud</span> license is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d252958e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d252958e60 ">To create profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d252958e60 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Next to the user profile that maps to your customer community license, click **Clone**.
    
    If your community license is Customer Community, then select either Customer Community User or Customer Community Login User as the user profile. If your community license is Customer Community Plus, select either Customer Community Plus User or Customer Community Plus Login User as the user profile.
3. Enter a name for the cloned profile, for example Banking Customer Community User, and then save your changes.
    
    This cloned profile becomes the baseline that grants your portal users access to Financial Services Cloud features.