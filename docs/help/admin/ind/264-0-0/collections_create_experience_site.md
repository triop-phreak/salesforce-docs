---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a4514fcbed42856a1f4466cd57b1de6460fed7cf29b4316055f41d1aba74cec
title: Create an Experience Site by Using the Collections and Recovery Portal Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_create_experience_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_create_experience_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8faee1401340ef31bb3e5d8f1d38bcb6b97c3bc6d762e4e3b99cd493d4cd3bc
description: Give your customers access to the Collections and Recovery features through the Collections and Recovery Experience site.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create an Experience Site by Using the Collections and Recovery Portal Template

Give your customers access to the Collections and Recovery features through the Collections and Recovery Experience site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1862e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1862e68 ">To create an Experience site by using Collections and Recovery Portal
              template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1862e68 ">
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;"> View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1862e68 ">To customize the Experience site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1862e68 ">
              <p>Be a member of the portal AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the portal AND View Setup and Configuration AND an Experience Cloud admin,
                publisher, or builder in that portal</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you create an Experience Cloud site, [enable Digital Experiences in Salesforce](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&language=en_US).

Use the prebuilt portal template, Collections and Recovery Portal to create an Experience Cloud site so that collections specialists of third-party agencies can use this portal to monitor and manage collection and recovery operations.

1. In Setup, find and select **All Sites**.
2. Click **New**, and select the **Collections and Recovery Portal** template.
3. Click **Get Started**.
4. Enter a name for the site.
5. Enter the name of your site as the URL.
    
    This name is appended to the domain that you created when you enabled Digital Experiences. For example, if your site’s domain name is cumuluscapital.com and if you’re creating a collections and recovery site, you can enter CollectionsAndRecovery to create the URL, cumuluscapital.com/CollectionsAndRecovery.
6. Click **Create**.
7. Click **Administration**, and then under Settings, click **Activate**.
8. Under Members, from the Search dropdown, select **Customer**.
9. From Available Profiles, add your cloned community profile to the Selected Profiles list.
10. Save your changes.