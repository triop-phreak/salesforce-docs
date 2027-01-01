---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bac4dfbe12b1e9fa04c2b2e3d9aedbd31636c45045caf7b3b593a653acf50fb0
title: Set up Digital Experiences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/set_up_digital_experiences.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.set_up_digital_experiences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7e8dc7126b74a82894cae53710d6074b99190e7a7c501d1f7085ecf67954d35
description: Create a Self-Service Portal from an Experience Cloud template. Set up the newly created site and publish it. Then set a contact as a customer to log in to the Experience Cloud.
products:
  - Energy and Utilities
release: "264"
---
# Set up Digital Experiences

Create a Self-Service Portal from an Experience Cloud template. Set up the newly created site and publish it. Then set a contact as a customer to log in to the Experience Cloud.

With Energy and Utilities Cloud, you can use an Experience Cloud template to create a Self-Service Portal.

## Create an Experience Cloud Site

Create the Self-Service Portal as an Experience Cloud site from a template to give your customers access to their account and self-service capabilities.

### Required Editions

Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d96720e98">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96720e98 ">To create an experience cloud site:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96720e98 ">Energy &amp; Utilities Objects for Experience Cloud Users</td>

              </tr>
            </tbody>
          </table>

To know more about building Experience Cloud sites, see [Build and Customize your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_build.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Digital Experience, and then select **Digital Experiences**.
2. Select **Enable Digital Experiences**, then save your changes.
3. In the All Sites page, click **New**.
4. Click **EU Self Service Portal**.
5. Click **Get Started**.
6. Enter a name, and if necessary, enter a custom URL for your Self-Service Portal, then click **Create**.
7. Activate the experience cloud site you created.
    1. From Setup, in the Quick Find box, enter All Sites, and then select **All Sites**.
    2. Click **Builder** next to the site your want to activate.
    3. Click **Workspaces**, then select **Administration**.
    4. In Settings, click **Activate**, and then click **OK**.
    5. To provide access to a user profile, in Members, under Select Profiles, find the profile that you want to provide access to in the Available Profiles column, and then add it to the Selected Profiles column.
        
        For example, add **Energy Utilities Customer User** to the Selected Profiles section.
8. Publish the experience cloud site.
    1. From Setup, in the Quick Find box, enter All Sites, and then select **All Sites**.
    2. Click **Builder** for the **Self-Service Portal**.
    3. Click **Publish** , and then click **Confirm**.

You can find the new Experience Cloud site in the All Sites list under Digital Experiences. You receive an email when the site is published.

## Sharing Set for Digital Experiences

Review the recommended sharing set for Digital Experience users. A sharing set grants portal users access to any record associated with an account or contact that matches the user's account or contact. You can grant access to records via access mapping, which defines access for each object in the sharing set.

For more information, see [Create a Sharing Set for Experience Cloud Site Users](https://help.salesforce.com/s/articleView?id=platform.networks_setting_light_users.htm&type=5&language=en_US).

  
| Object | Access Determined By | Access Level |
| --- | --- | --- |
| Account | User:Account = Account:Id | Read/Write |
| Contact | User:Account = Contact:Account | Read/Write |
| Case | User:Account = Case:Account | Read/Write |
| Individual Application | User:Account = Individual Application:Account | Read/Write |
| Energy Service Agreement | User:Account = EnergyServiceAgreement:Account | Read/Write |

## Set a Contact as a Customer

All customer contacts must have the right permission sets to access the Self-Service Portal. Set a contact as a customer and assign permission sets to the profile so that you can log in as the sample contact.

### Required Editions

Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d96720e479">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96720e479 ">To log in as another contact:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96720e479 ">Energy &amp;
                  Utilities Objects for Experience Cloud Users</td>

              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select **Contacts**.
2. In the contact that you want to modify, click **Actions**.
3. Click **Enable Customer User**.
4. Create a new customer with the Customer Community license, and assign the Experience Cloud profile.
    
    For example, assign the **Energy Utilities Customer User**
5. In the user page, in Permission Set Assignments, click **Edit Assignments**.
6. Move these required permission sets from the Available Permission Sets column to the Enabled Permission sets column.
    
    - EAndU Cloud Program CC
    - Energy & Utilities Cloud for Experience Cloud
    - Energy & Utilities Cloud Billing Account for Experience Cloud
    - OmniStudio User
    - Product Catalog Management Customer Community User
7. Save your changes.
8. In the page of the sample contact, click Actions, then click **Log in to Experience as User**.