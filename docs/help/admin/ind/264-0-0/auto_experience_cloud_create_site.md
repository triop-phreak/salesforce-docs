---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85d8cfd71f17a160e43d8198ccbedc29914206183d24b6af33be836d0c77da58
title: Create an Experience Cloud Site with the Automotive Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_experience_cloud_create_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_experience_cloud_create_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f452d249bcc2c0e1360916a181ec0f55afe6d90301272086bb57e903908e2a0
description: Use Experience Cloud to give your partners or customers access to Automotive capabilities. You can use the predefined template, which includes the Automotive objects, to create a site for partners or customers. You can also use an existing site in your org, or create a site from scratch and add the Automotive objects to your Experience Cloud site.
products:
  - Automotive
release: "264"
---
# Create an Experience Cloud Site with the Automotive Template

Use Experience Cloud to give your partners or customers access to Automotive capabilities. You can use the predefined template, which includes the Automotive objects, to create a site for partners or customers. You can also use an existing site in your org, or create a site from scratch and add the Automotive objects to your Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d129803e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129803e63 ">To create a Digital Experience site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129803e63 ">Create and Set Up Experiences</td>

          </tr>
        </tbody>
      </table>

To set up a site, enable Experience Cloud in your org and clone the Partner User or Customer Community Plus user profile. See [Create an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&type=5&language=en_US).

1. From Setup, enter Sites in the Quick Find box, and select **All Sites** under Digital Experiences.
2. Click **New**.
3. Select the Automotive template, and click **Get Started**.
    
    If you want to create a partner portal to only collaborate on sales agreements, forecasts, and rebate programs, you can also use the Manufacturing template. But we recommend using the Automotive template because of the additional capabilities that it offers. Instead, you can assign the relevant Manufacturing permission sets to the partner user.
4. Enter a name for the site, the domain name, and click **Create**.
5. On the landing page, click **Builder** to customize and design the workspace for partners.
6. To finalize your changes, click **Publish**.
7. Click **Administration**, and go to the **Members** tab.
8. Select which user profile can access the site.
9. Select the permission sets that can access the site.
10. Save your changes.
11. Go to the Settings tab and click **Activate**.
    
    When the site is Active and welcome emails are enabled, users with the profiles or permission sets that you added receive a welcome email.