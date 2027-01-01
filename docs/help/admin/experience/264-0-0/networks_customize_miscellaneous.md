---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc64662f72f00f0fc349b96c9f4b8a4060920a1f636653f547440111878a8630
title: Configure Settings in Your Administration Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_customize_miscellaneous.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_customize_miscellaneous.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef65d488c4ca6192facc285994508ca732e156fd1a22fa0b27c892e112c9ba1c
description: Configure settings in your administration workspace, and enable other optional features in your Experience Cloud site such as user nicknames, guest access, private messages, direct messages, content flagging, and reputation levels.
products:
  - Experiences
release: "264"
---
# Configure Settings in Your Administration Workspace

Configure settings in your administration workspace, and enable other optional features in your Experience Cloud site such as user nicknames, guest access, private messages, direct messages, content flagging, and reputation levels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR, Aura, and Visualforce sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d84697e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84697e79 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84697e79 ">
              <ul>
                <li>Create and Set Up Experiences AND View Setup and Configuration AND be a member
                  of the site<p>OR</p>
                </li>

                <li>View Setup and Configuration AND be a member of the site AND have appropriate
                  <a href="https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&amp;language=en_US" target="_blank">role-based site access</a>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Beginning in Summer ’26, Chatter is turned off by default in all new orgs. For any features in these orgs that require access to Chatter functionality or the Chatter APIs, turn on Chatter by going to **Setup** | **Chatter Settings** and selecting **Enable**. For details, see [Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US).

To use these settings, Chatter must be enabled in your org.

1. Open Experience Workspaces.
2. Click **Administration** | **Preferences**.
3. Change the desire settings and then save your changes.

- General
    
    - [Show nicknames](https://help.salesforce.com/s/articleView?id=platform.networks_enable_nickname_display.htm&type=5&language=en_US) instead of full names in your site. Enabling nickname display allows more privacy and protects member identities. This protection is especially helpful in a public site where unregistered visitors can access member profiles.
    - Enable Chatter messages, which let members have secure private conversations with other Chatter users. To expose Chatter messages for external users, administrators must also enable the Chatter tab in sites using the Salesforce Tabs + Visualforce template.
    - [Enable direct messages](https://help.salesforce.com/s/articleView?id=experience.networks_enable_direct_messages.htm&release=264.0.0&type=5 "Allow members to send direct messages to start a private conversation with up to 16 people, including the sender. Direct messages are supported in all Aura sites and in Lightning Bolt Solutions, such as the Lightning Partner Management solution."), which allows members to have secure private conversations in sites built using the Customer Service template.
    - [Optimize cached images for guest users on all devices](https://help.salesforce.com/s/articleView?id=experience.networks_files_optimize_images_all_devices.htm&release=264.0.0&type=5 "When guest users visit your site, cached images are optimized to best suit the user’s phone, tablet, or desktop computer. Image optimization makes your site’s pages load faster, which creates a better browsing experience for your visitors."). Resize images for faster loading on all devices. This feature is available when you use Salesforce's CDN for Digital Experiences.
    - [Let guest users view asset files and CMS content available to the site](https://help.salesforce.com/s/articleView?id=platform.networks_public_access.htm&type=5&language=en_US). Asset files include images associated with topics, recognition badges, site branding, and account branding. If public access is enabled in Experience Builder at the page or site level, this preference is automatically enabled. To ensure that guest users can view CMS collections on your LWR site’s public pages, also enable Allow guest users to access public APIs.
    - [Use custom Visualforce error pages](https://help.salesforce.com/s/articleView?id=platform.networks_custom_error_pages_vf_auth.htm&type=5&language=en_US), if you want authenticated users to see your custom branded Visualforce error pages.
    - Show all settings in Workspaces that are hidden by default based on how you set up your site. Enabling this setting overrides the dynamic navigation provided in Experience Workspaces.
- Experience Management
    
    - [Allow members to flag posts, comments, or files for moderation](https://help.salesforce.com/s/articleView?id=experience.networks_moderation_enable.htm&release=264.0.0&type=5 "Turn on flagging for your Experience Cloud site to let members flag posts, comments, files, and messages that they deem inappropriate."). Members can flag items that contain inappropriate language or sensitive information.
    - [Enable Upvotes and Downvotes](https://help.salesforce.com/s/articleView?id=experience.networks_chatter_updown_vote.htm&release=264.0.0&type=5 "Enable upvoting and downvoting in lieu of liking questions and answers in your Experience Cloud site. When you enable upvoting and downvoting, members see an Upvote option under a question or answer and a Downvote option on the question or answer’s overflow menu. The Like option goes away. Upvoting and downvoting are disabled by default in Experience Cloud sites created in Spring ’19 and later.") to allow members to participate in evaluating the worth of a question or answer. Up and down voting is enabled by default in sites created as of Winter ’18 and later.
    - [Enable Reputation](https://help.salesforce.com/s/articleView?id=experience.networks_reputation_enable.htm&release=264.0.0&type=5 "Enable reputation so that site members are recognized and rewarded for participating.") to allow community managers to set up a point system that rewards users who participate in the site. Administrators set up corresponding reputation levels that users see on their profile.
    - [Enable knowledgeable people](https://help.salesforce.com/s/articleView?id=experience.networks_reputation_enable.htm&release=264.0.0&type=5 "Enable reputation so that site members are recognized and rewarded for participating.") so you can discover who's knowledgeable on topics and endorse people for their knowledge on a topic.
- Files
    
    - Set the maximum size in MB for uploaded files.
    - Specify the types of files that can be uploaded.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note Salesforce doesn't support downloads for files that are larger than 2 GB.

These additional optional features can be found in Setup and other areas of Experience Workspaces.

- [Assign Permission to Verify Answers for Your Company](https://help.salesforce.com/s/articleView?id=experience.networks_chatter_company_verify.htm&release=264.0.0&type=5 "Sometimes there’s more than one correct answer to a question. Among the correct answers, your company can prefer one course for people to follow. You can highlight an answer that your company endorses by marking it as Company Verified. Questions marked as Company Verified or as Best Answer are copied to the top of the thread under a Top Rated Answers section.") to allow selected members to mark an answer as company verified.
- [Assign Post Pinning Permission](https://help.salesforce.com/s/articleView?id=experience.networks_chatter_pin_post.htm&release=264.0.0&type=5 "Pin a post to give more exposure to your most critical information. In your site’s group and topics feeds, an authorized user can pin up to three posts to the top of the feed. A pinned post stays in place until an authorized user unpins it. Pinning a post is only available in Aura sites.") to allow selected members to pin a critical post to the top of a group or topics feed.
- [Assign a Default Experience to a User Profile](https://help.salesforce.com/s/articleView?id=platform.network_affinity.htm&type=5&language=en_US) to associate that profile with a specific Experience Cloud site. Notification emails about site-agnostic objects, like cases, accounts, and opportunities, take on the default site’s branding. Links in the emails take users to the default site—no more news from nowhere.
- [Add Rich Publisher Apps to Your Feeds](https://help.salesforce.com/s/articleView?id=experience.networks_chatter_rich_publisher_apps.htm&release=264.0.0&type=5 "Customize the Chatter publisher with payloads that are unique to your business process. Add a form to a post; choose from a selection of branding images; add inspiration to your feed with profound quotations. Select from the custom apps your team creates or acquires from AppExchange. Add up to five apps to the Chatter publisher.") to enhance your feeds with items that are unique to your business process.

#### See Also

- [Show Nicknames Instead of Full Names in an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.networks_enable_nickname_display.htm&type=5&language=en_US)
- [Give Secure Access to Unauthenticated Users with the Guest User Profile](https://help.salesforce.com/s/articleView?id=platform.networks_public_access.htm&type=5&language=en_US)
- [Use Custom Visualforce Error Pages for Authenticated Users](https://help.salesforce.com/s/articleView?id=platform.networks_custom_error_pages_vf_auth.htm&type=5&language=en_US)
- [Enable Members to Flag Items in Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_moderation_enable.htm&release=264.0.0&type=5 "Turn on flagging for your Experience Cloud site to let members flag posts, comments, files, and messages that they deem inappropriate.")
- [Enable Reputation in Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_reputation_enable.htm&release=264.0.0&type=5 "Enable reputation so that site members are recognized and rewarded for participating.")
- [Limit Files in Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_enable_file_limits.htm&release=264.0.0&type=5 "Restrict the size and types of files that your members can upload. This list of file types lets you control what your members upload and also prevents spammers from polluting your Experience Cloud site with inappropriate files.")