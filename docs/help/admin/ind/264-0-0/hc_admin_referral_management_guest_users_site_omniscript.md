---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73736ebf4f768a94ce9a0d3b6aac15bb5f0826a8a990b7fd9082d4e68e0d9f24
title: Add the Create Referral Omniscript to Your Guest Referral Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_guest_users_site_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_guest_users_site_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6528310a6e76076a70ba2fdde435795c182f21a63f871e888b1eb6fee5c5dc5
description: Add your customized version of the Create Referral Omniscript to your guest referral Experience Cloud site.
products:
  - Health
release: "264"
---
# Add the Create Referral Omniscript to Your Guest Referral Site

Add your customized version of the Create Referral Omniscript to your guest referral Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d234179e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d234179e66 ">To set up an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d234179e66 ">
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Click **Builder** next to your guest referral site.
3. Drag the Omniscript component onto the canvas and configure its properties. For **OmniScript Type** and **OmniScript SubType**, enter the type and subtype values from your custom version of the Create Referral OmniScript.
    
    If you created a version with the same type and subtype as the sample:
    
    1. For OmniScript Type, select **HealthCloudReferral**.
    2. For OmniScript SubType, select **CreateReferral**.
4. Publish the site.