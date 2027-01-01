---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81684876a504cf3a2deb646e9b10dc7a15382e17d057e2235ee0a47fb697a23b
title: Turn On Partner Cloud Initial Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_turn_on_initial_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_turn_on_initial_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d20f8fd4e99d79cca62635afebc08795daf1ca04069b21715094b7ab72fde68
description: Turn on Partner Cloud Initial Setup to prepare your Salesforce org for partner collaboration. Salesforce automatically runs five configuration steps, including enabling Digital Experience Cloud and creating a partner community site.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Turn On Partner Cloud Initial Setup

Turn on Partner Cloud Initial Setup to prepare your Salesforce org for partner collaboration. Salesforce automatically runs five configuration steps, including enabling Digital Experience Cloud and creating a partner community site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d6756e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6756e52 ">Enable and configure feature; assign permissions.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6756e52 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

1. From the gear menu, select **Salesforce Go**, and then search for Partner Cloud Initial Setup on the Salesforce Go Home page.
2. Click **Set Up**.
3. On the Partner Cloud Initial Setup page, click **Get Started**.
4. Click **Turn On**
5. Confirm to continue.
    
    Salesforce runs five automated configuration steps:
    
    - Turns on Digital Experiences.
    - Opens visibility of partner portal pages, so features like partner contracts display correctly for your partners.
    - Gives you access to the Channel Management Console app.
    - Creates a partner community site in the Preview status for your review before publishing.
    - ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-partner_cloud-264-0-0-production-enus/54b25c0e-6536-4ff0-aadd-b2ecaa96092f/images/icon_note.png)
        
        Note If a site with the same name already exists in your org, Salesforce reuses that site and marks this step as complete instead of creating a new one.
    - Turns on an option for partner self-registration with a standard external profile.

Wait for all five steps to be completed, then proceed with the manual setup steps to finish setting up channel manager roles, sharing settings, and partner site access. See [Set Up Partner Experience](https://help.salesforce.com/s/articleView?id=xcloud.pc_setup_partner_experience.htm&release=264.0.0&type=5 "Configure your Salesforce partner ecosystem by reviewing org-wide sharing settings, building and publishing your site, and granting user profile access before activating the site for your channel managers.").