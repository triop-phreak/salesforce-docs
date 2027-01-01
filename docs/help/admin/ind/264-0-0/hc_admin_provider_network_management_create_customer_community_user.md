---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7ee67693d309b8e8020de036519cf6f5bebde8c31526b54a249832ea47972fc
title: Create a User Profile for Experience Cloud Site Membership
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_create_customer_community_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_create_customer_community_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5178fb9c634583adc844fab589fc1bd7ca05194bbb51f191875d5bd2df900c30
description: Define user access by creating a community user profile. Provide proper site membership by assigning the profile to a person account and granting the required licenses and permissions.
products:
  - Health
release: "264"
---
# Create a User Profile for Experience Cloud Site Membership

Define user access by creating a community user profile. Provide proper site membership by assigning the profile to a person account and granting the required licenses and permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud with the
                Health Cloud for Experience Cloud Sites, Health Cloud Provider Network Management, Customer
                Community or Customer Community Plus, and Genie Data Platform Starter add-on licenses</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d209314e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d209314e68 ">To create profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d209314e68 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. Create and configure a community user profile.
    1. From Setup, in the Quick Find box, enter and select **Profiles**.
    2. Clone the Customer Community or the Customer Community Plus User profile.
    3. Click **Edit**.
    4. In the General User Permissions section, select **Enables consumers and partners to execute OmniScripts, DRs, Cards through a Community or off platform**.
    5. In the Standard Object Permissions section, enable access for these Omnistudio entities.
        
        - Omni Data Transformations
        - Omni Data Transformation Items
        - Omni Electronic Signature Templates
        - Omni Processes
        - Omni Process Compilations
        - Omni Process Elements
        - Omni Process Transient Data
        - Omniscript Saved Sessions
        - Omni UI Cards
    6. Save your changes.
    7. On the profile details page, in the Standard Field-level Security section, click **View** next to Omni DataPack, and then click **Edit**.
    8. Enable Read access for all fields.
    9. Similarly, enable field-level security for all fields for these Omni entities.
        
        - Omni DataPack
        - Omni Data Transformation
        - Omni Data Transformation Items
        - Omni Electronic Signature Templates
        - Omni Global Auto Number
        - Omni Process
        - Omni Process Compilation
        - Omni Process Element
        - Omni Process Transient Data
        - Omniscript Saved Session
        - Omni UI Card
2. From the App Launcher, find and select **Sales App**.
3. Click **Accounts**.
4. Create a person account and give a name to it.
5. On the account details page, click the ![Dropdown list view to see the account details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/list_view_down_arrow_lex.png) icon, and then select **Enable Customer User**.
6. On the user detail page, enter your Salesforce email address and provide a unique username that's not your email address.
7. Under User License, select **Customer Community Plus** or **Customer Community**.
8. Select the profile that you created earlier.
9. Save your changes.
10. Under Permission Set Assignment, assign the Provider Network Management for Experience Cloud Sites and Omnistudio User permission sets to the community user.