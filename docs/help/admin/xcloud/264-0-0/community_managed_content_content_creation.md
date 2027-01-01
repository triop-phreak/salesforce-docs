---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccf40eb667d2a775421d139de30a25754d9ad5c39910c0fa9849218e6e941bdd
title: CMS Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/community_managed_content_content_creation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.community_managed_content_content_creation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19365f0c41825c126b5913beb5f108b46362235cd6f31d533c261047ef97ff7f
description: Create, organize, schedule, publish, and delete digital content in CMS workspaces.
products:
  - Salesforce CMS
  - Cross Cloud
release: "264"
---
# CMS Content

Create, organize, schedule, publish, and delete digital content in CMS workspaces.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

CMS content items are unique to each CMS workspace. You can create original content directly in a CMS workspace by using the CMS content editor, or import content to a workspace from another source. When you publish content, it’s shared with all channels associated with that CMS workspace. You can see how your content looks on your site and set up publication schedules to plan the delivery to your CMS channels.

Save time and space when you share content between enhanced CMS workspaces. To reuse content between workspaces without duplicating records, work with content shared from a source workspace to a target workspace in the Shared with Workspaces folder. After workspaces are shared, you can make copies of a shared content record and save it to a folder in a target enhanced CMS workspace.

Managed content and variants of managed content items are considered one content record. For example, a managed content item with three translations is one record. CMS content refers to content created and added to your CMS workspaces. You can add other kinds of content to an Experience Cloud site such as Salesforce CRM data. To work with content such as Salesforce files and libraries, Salesforce knowledge, or an external CMS, see [Find Your Way Around Experience Workspaces](https://help.salesforce.com/s/articleView?id=experience.networks_workspaces.htm&type=5&language=en_US).

Deliver personalized content to your audience with dynamic collections. In enhanced CMS workspaces, tag content with content taxonomy terms, and then create dynamic collections based on the tags.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/images/icon_note.png)

Note Take time to consider your needs and [plan your site’s content management strategy](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_plan_content_strategy.htm&type=5&language=en_US).

- **[Types of CMS Content](https://help.salesforce.com/s/articleView?id=xcloud.cms_customcontenttypes.htm&release=264.0.0&type=5)**  
    Every CMS workspace comes with standard content types. You can also create custom content types for your specific needs, like blog posts or product announcements. To create custom content types, use the Managed Content API or CMS Content Type Manager in AppExchange.
- **[Create and Manage CMS Content](https://help.salesforce.com/s/articleView?id=xcloud.cms_content_create_manage.htm&release=264.0.0&type=5)**  
    Create and edit content in your CMS and enhanced CMS workspaces without changing what's live in your CMS channels. In enhanced CMS workspaces, clone existing content records of any type, including the content's variants.
- **[Use Content from External Providers in Enhanced CMS Workspaces](https://help.salesforce.com/s/articleView?id=xcloud.cms_content_external.htm&release=264.0.0&type=5)**  
    Connect your external content provider or digital asset management (DAM) system to Salesforce CMS to streamline content creation in enhanced CMS workspaces.
- **[Deploy and Set Up the CMS Base Data Kit](https://help.salesforce.com/s/articleView?id=xcloud.cms_base_data_kit_setup.htm&release=264.0.0&type=5)**  
    Deploy and configure the CMS Base data kit to support semantic and AI-powered search. Deploy the data kit in a specific data space, and then configure settings, such as transform frequency and search indexes. Data 360 ingests content metadata from Salesforce CMS to power these AI-driven search experiences.
- **[Apply Taxonomy Tags to Content](https://help.salesforce.com/s/articleView?id=xcloud.cms_content_tag.htm&release=264.0.0&type=5)**  
    When a content taxonomist creates a content taxonomy for your org, you search for tags and add them to the content record. Tag your enhanced CMS content with taxonomy tags, and then define conditions that automatically add content items to a dynamic collection.
- **[Work with Image Content in Salesforce CMS](https://help.salesforce.com/s/articleView?id=xcloud.cms_images_overview.htm&release=264.0.0&type=5)**  
    Updating your Salesforce CMS content with images is easy, and there’s lots of flexibility when you work with image references in other content.
- **[Publish Content to CMS Channels](https://help.salesforce.com/s/articleView?id=xcloud.cms_content_publish.htm&release=264.0.0&type=5)**  
    In CMS workspaces, publishing a content item makes it immediately available for use in all channels added to the workspace including site channels. If you publish a new version of content that's live, the existing live content is replaced with the new version. You can publish content immediately or schedule a later publication date.
- **[Unpublish Content from CMS Channels](https://help.salesforce.com/s/articleView?id=xcloud.community_managed_content_unpublishing_content.htm&release=264.0.0&type=5)**  
    Remove content from published destinations and make it unavailable for use in CMS channels with manual unpublishing.
- **[Delete Content from a CMS Workspace](https://help.salesforce.com/s/articleView?id=xcloud.community_managed_content_delete_content.htm&release=264.0.0&type=5)**  
    As your business grows and changes, so does your content. To keep your CMS workspace tidy, delete content. Deleting a content item removes all versions and variants of the item from your workspace. The procedure to delete content from an enhanced CMS workspace differs from the procedure to delete content from a CMS workspace.
- **[Work with Extensions in Salesforce CMS](https://help.salesforce.com/s/articleView?id=xcloud.cms_content_editor_sidebar_extensions.htm&release=264.0.0&type=5)**  
    Use extensions to add productivity tools to the content editor in an enhanced CMS workspace. Streamline your content workflow with generative AI tools, spell checkers, and translation services. Developers can build extensions for specific CMS content types.
- **[Add Videos to Content from the Rich Text Editor](https://help.salesforce.com/s/articleView?id=xcloud.cms_content_rte_video.htm&release=264.0.0&type=5)**  
    Embed video in rich text fields to enliven your content with product reviews, promotional videos, instructional walk-throughs, and more.
- **[Create Content Publication Schedules in Salesforce CMS](https://help.salesforce.com/s/articleView?id=xcloud.cms_schedule_create.htm&release=264.0.0&type=5)**  
    Publish and unpublish Salesforce CMS content at designated dates and times.
- **[Export and Import Content with Salesforce CMS](https://help.salesforce.com/s/articleView?id=xcloud.cms_import_export_overview.htm&release=264.0.0&type=5)**  
    Get an overview of how to add content to a CMS or enhanced CMS workspace, or transfer content from one org to another. Learn more about how to format and handle content in some common use-case scenarios.
- **[Translate Salesforce CMS Content](https://help.salesforce.com/s/articleView?id=xcloud.cms_translations_overview.htm&release=264.0.0&type=5)**  
    To meet the global demands of your business, offer your content in multiple languages. First, set up your CMS workspace with the languages you require. Then manage the content through the translation lifecycle, from draft to publish.
- **[Salesforce CMS Content Key](https://help.salesforce.com/s/articleView?id=xcloud.cms_content_key.htm&release=264.0.0&type=5)**  
    The Salesforce CMS content key is a unique identifier that sticks with your content through version updates and across Salesforce orgs, sites, and components. You can use the content key to copy content between orgs, such as from sandbox to production, using the Salesforce CMS export and import feature.
- **[View CMS Content Details in Enhanced CMS Workspaces](https://help.salesforce.com/s/articleView?id=xcloud.cms_content_details.htm&release=264.0.0&type=5)**  
    The content detail page in enhanced CMS workspaces gives a summary of a content item. If the content item has variants, you can switch between them from the left navigation menu. In the center column, see a quick view of the content. View content details, version history, and see where the content is published or referenced. Edit, publish, or unpublish, and run content workflows for your content.
- **[View Content Version History in Salesforce CMS](https://help.salesforce.com/s/articleView?id=xcloud.cms_content_versionhistory.htm&release=264.0.0&type=5)**  
    On the content detail page, the Version History list shows all versions of a content item, its status, and the date and time it was last modified.

#### See Also

- [Add Salesforce CMS Content to Your Experience Builder Site](https://help.salesforce.com/s/articleView?id=experience.networks_cms_content.htm&type=5&language=en_US)
- [Role-Based Access in Salesforce CMS](https://help.salesforce.com/s/articleView?id=xcloud.cms_access_control_overview.htm&release=264.0.0&type=5 "Use role-based access to control who does what in each CMS workspace. Contributors are users or public groups in your org that you add to your CMS workspace. Contributors can belong to more than one workspace and have specific roles in each workspace, according to the level of access they need.")
- [_CMS Developer Guide:_ Connect Your External CMS to Your Experience Builder Site](https://developer.salesforce.com/docs/atlas.en-us.cms-dev.meta/cms_dev/communities_dev_cms_connect_intro.htm)
- [Select a Security Level in Experience Builder Sites](https://help.salesforce.com/s/articleView?id=experience.networks_security_csp_scriptlevel.htm&type=5&language=en_US)
- [View Content Version History in Salesforce CMS](https://help.salesforce.com/s/articleView?id=xcloud.cms_content_versionhistory.htm&release=264.0.0&type=5 "On the content detail page, the Version History list shows all versions of a content item, its status, and the date and time it was last modified.")
- [CSP and Lightning Locker in Experience Builder Sites](https://help.salesforce.com/s/articleView?id=experience.networks_security_csp_overview.htm&type=5&language=en_US)
- [Manage Trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&type=5&language=en_US)
- [Create Content Publication Schedules in Salesforce CMS](https://help.salesforce.com/s/articleView?id=xcloud.cms_schedule_create.htm&release=264.0.0&type=5 "Publish and unpublish Salesforce CMS content at designated dates and times.")