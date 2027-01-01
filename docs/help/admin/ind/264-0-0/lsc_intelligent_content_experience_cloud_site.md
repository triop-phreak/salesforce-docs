---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cff47359af1defe4cc6eda5fa792b55dfeb775bdf09c92d0ff6ee90ace0fedf
title: Create an Experience Cloud Site for Presentations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_intelligent_content_experience_cloud_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_experience_cloud_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7bd37754417250583f29199e5637699d8ef027874aa0624ea0889be677db79e0
description: Provide healthcare professionals (HCPs) with secure, token based access to a dedicated portal for reviewing presentations. When field users share presentations as email links, HCPs can view content in the presentation player without logging in or downloading attachments. In your Experience Cloud site, HCPs always see the latest version of the presentation content, and Life Sciences Cloud for Customer Engagement tracks presentation metrics and engagement data.
products:
  - Life Sciences
release: "264"
---
# Create an Experience Cloud Site for Presentations

Provide healthcare professionals (HCPs) with secure, token based access to a dedicated portal for reviewing presentations. When field users share presentations as email links, HCPs can view content in the presentation player without logging in or downloading attachments. In your Experience Cloud site, HCPs always see the latest version of the presentation content, and Life Sciences Cloud for Customer Engagement tracks presentation metrics and engagement data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d177171e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d177171e66 ">To create an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177171e66 ">
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d177171e66 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177171e66 ">
              <p>Create and Set Up Experiences AND View Setup and Configuration AND be a member of the
                site</p>
              <p>OR</p>
              <p style="margin-bottom:0;">View Setup and Configuration AND be a member of the site AND have appropriate role-based
                site access</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d177171e66 ">To assign Permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177171e66 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

Before you create an Experience Cloud site, [enable digital experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&language=en_US).

1. [Create an Experience Cloud site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&language=en_US) by using an Aura Template, or add a new page to your existing Experience Cloud site for remote engagement sessions.
    
    In the current release, only Aura sites are supported.
2. From Builder, create a page for viewing presentations.
3. Select **Components**.
4. Search for and drag the custom **Presentation Player Digital Experience** component to the page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Ignore the missing access identifier warning. When HCPs click presentation links, Salesforce includes the access identifier from the related presentation party access record in the URL to load the presentation and control access.
5. For language support, select **Components** and drag the **Language Selector** component to the page.
6. In Properties, set Page Access to **Public**.
7. Publish the site.
8. [Assign the Access Presentation Player for Digital Experience permission set to guest users](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_grant_site_access.htm&release=264.0.0&type=5 "Assign required permission sets so that healthcare professionals (HCPs) can open email links and view presentations in your Experience Cloud site without logging in.").
    
    Updating the guest user profile allows HCPs to view presentations in your Experience Cloud site without logging in.
9. [Grant accounts access to your Experience Cloud site](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_experience_cloud_site_account_access.htm&release=264.0.0&type=5 "If needed, grant access to your Experience Cloud sites for specific permission sets or profiles in your Salesforce org. If you skip these steps, healthcare professionals (HCPs) can still join remote sessions and view presentations as guest users without logging in.").
    
    These steps grant access to your sites to specific permission sets or profiles. If you have an Experience Cloud site for remote engagement sessions and you've granted access to the site, skip this step.
10. In the Builder's general settings for the page, find and save the presentation page URL. You need it when you configure presentation settings in Life Sciences Commercial.
    
    This URL directs emailed links to open presentations in your Experience Cloud site.
11. Activate the site.

#### See Also

- [Customize Sites with Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_designer_overview.htm&language=en_US)
- [Manage Your Site's Pages and Their Properties in Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_builder_manage_pages_overview.htm&language=en_US)