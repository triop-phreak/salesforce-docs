---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3184d6e0672c4b2e419abb87f67b8c2f3c228908689c87dcbc681f8770c87e6
title: Set Up an Experience Cloud Site for Advanced Therapy Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_advanced_therapy_management_prepare_to_configure_experience_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_advanced_therapy_management_prepare_to_configure_experience_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4fcc186ac6d52b9e4bb59d55c141cba836de293c2b24ed42c764a23f1acdeb4
description: To set up an Experience Cloud site, first enable Digital Experiences and create a site. Then, add profiles that can access your Experience Cloud site.
products:
  - Life Sciences
release: "264"
---
# Set Up an Experience Cloud Site for Advanced Therapy Management

To set up an Experience Cloud site, first enable Digital Experiences and create a site. Then, add profiles that can access your Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d261136e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d261136e66 ">To create an Experience Cloud site: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d261136e66 ">
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Make sure your org has the following user licenses: Customer Community, Customer Community Plus, or the External Apps Login User.

1. Set your (system administrator’s) role as CEO.
2. [Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=ind.admin_enable_community.htm&type=5&language=en_US) for Advanced Therapy in Experience Cloud.
3. [Create an Experience Cloud site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&type=5&language=en_US) for your treatment center.
4. Add profiles to your Experience Cloud site.
    1. In the newly created site, click **Administration**, and then click **Members**.
    2. Under Search Profiles, for Search, select **Customer**.
    3. Move the desired profiles from the Available Profiles to the Selected Profiles. For example, move the External Apps Login User.
        
        You can move any of these community profiles to the Selected Profiles list: Customer Community Plus Login User, Customer Community Plus User, Customer Community Plus User Cloned, Customer Community User, and External Apps Login User.
    4. Save your changes.