---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb5d5aa16aeb4317c95b29572df70f2816b388f996c47be774757bafe07e6e53
title: Create an Experience Cloud Site for Remote Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_remote_engagement_create_experience_cloud_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_create_experience_cloud_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96341c4b99f699fdd842494ce2ced0362134872948ee192bb3ef323c42d9d111
description: Enable attendees to join video call remote sessions by creating an Experience Cloud site.
products:
  - Life Sciences
release: "264"
---
# Create an Experience Cloud Site for Remote Engagement

Enable attendees to join video call remote sessions by creating an Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42596e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42596e68 ">To create an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42596e68 ">
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42596e68 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42596e68 ">
              <p>Create and Set Up Experiences AND View Setup and Configuration AND be a member of the site</p>
              <p>OR</p>
              <p style="margin-bottom:0;">View Setup and Configuration AND be a member of the site AND have appropriate role-based site access</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42596e68 ">To assign Permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42596e68 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

Before you create an Experience Cloud site, [configure Twilio credentials](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_configure_twilio_credentials.htm&release=264.0.0&type=5 "The Life Sciences Customer Engagement managed package includes the named and external credentials for Twilio. To finalize the setup, add authentication parameters such as the Twilio account ID, authorization token, API key, and secrets.") and [enable digital experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&language=en_US).

1. [Create an Experience Cloud site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&language=en_US) by using an Aura Template, or add a new page to your existing Experience Cloud site for the presentation player.
    
    In the current release, only Aura sites are supported.
2. From Builder, create a page for the video call.
3. Select **Components**, and then drag the **HCP Remote Platform Conference** component to the page.
    
    The HCP Remote Platform Conference component is under Custom Components. You can also find it through the search bar.
4. For language support, select **Components** and drag the **Language Selector** component to the page.
5. Support viewing video call recordings.
    1. Create a video call player page.
    2. Select **Components** and then drag the **recordingPlayer** component to the page.
6. Add a trusted URL for video calls.
    1. From Setup, in the Quick Find box, search for and select **Trusted URLs**.
    2. Select **New Trusted URL**.
    3. Enter an API name, and in the URL field, enter https://\*.amazonaws.com.
    4. Select **Active**.
    5. Set the CSP Context to **All**, and then select **media-src (audio and video)**.
    6. Save your changes.
7. Return to Builder, and in the page's Properties, set Page Access to **Public**.
8. Publish the site.
9. Assign these permission sets to the [guest user profile associated with your Experience Cloud site](https://help.salesforce.com/s/articleView?id=platform.rss_config_guest_user_profile.htm&language=en_US).
    
    These permission sets allow attendees to join remote sessions without logging in.
    
    - Access Remote Engagement for Digital Experience
    - The permission set created in Configure Twilio Credentials
10. [If needed, grant specific permission sets or profiles access to your Experience Cloud site](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_experience_cloud_site_account_access.htm&release=264.0.0&type=5 "If needed, grant access to your Experience Cloud sites for specific permission sets or profiles in your Salesforce org. If you skip these steps, healthcare professionals (HCPs) can still join remote sessions and view presentations as guest users without logging in.").
    
    These optional steps grant access to your sites to additional permission sets or profiles. If you skip these steps, healthcare professionals (HCPs) can still join remote sessions and view presentations as guest users without logging in.
11. In the Builder's general settings for the page, find and save the video call page URL. You need it when you [configure video call settings](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_configure_video_call_settings.htm&release=264.0.0&type=5 "To support remote sessions with Twilio, configure video call settings in the Admin Console. These settings help you define and manage specific details about how your users can access and interact with remote sessions.").
12. Activate the site.

#### See Also

- [Customize Sites with Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_designer_overview.htm&language=en_US)
- [Manage Your Site's Pages and Their Properties in Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_builder_manage_pages_overview.htm&language=en_US)