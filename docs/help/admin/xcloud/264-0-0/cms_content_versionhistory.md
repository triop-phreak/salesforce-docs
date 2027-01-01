---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0eda62533314a22984917dafeb3ab57d2ea6dd62876ae85f6d7e4b1fc9ae31a8
title: View Content Version History in Salesforce CMS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/cms_content_versionhistory.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.cms_content_versionhistory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24866e9a01349ff7a187b8f9ae5850466679acd2e01d4b9d76021e2a634bbf2d
description: On the content detail page, the Version History list shows all versions of a content item, its status, and the date and time it was last modified.
products:
  - Salesforce CMS
  - Cross Cloud
release: "264"
---
# View Content Version History in Salesforce CMS

On the content detail page, the Version History list shows all versions of a content item, its status, and the date and time it was last modified.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Version history gives you a point-in-time snapshot of your content, so you can compare versions and see the date and time they were published. Version History works a bit differently between a CMS workspace and an enhanced CMS workspace.

## Content Version History in a CMS Workspace

The version currently open in your content preview window is labeled Viewing. Your content can have a status of Draft, Staged, Published, or Archived.

- Draft: Content that hasn’t been published or scheduled for publication
- Staged: Content that’s scheduled to publish or unpublish
- Published: Content that’s published and available for use in your live sites
- Archived: Previously published versions of content that has been unpublished and is no longer available on your sites

One draft or published version exists at a time, but you can have many archived versions. To view an iteration of the content, click the version number. Depending on its status, you can review, copy, edit, publish, or unpublish the content.

To update your view of the versions, select **Refresh Tab** in the tab menu.

![Version History card in a CMS workspace](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/cms_contenthistory.png)

#### See Also

- [Salesforce CMS Content Key](https://help.salesforce.com/s/articleView?id=xcloud.cms_content_key.htm&release=264.0.0&type=5 "The Salesforce CMS content key is a unique identifier that sticks with your content through version updates and across Salesforce orgs, sites, and components. You can use the content key to copy content between orgs, such as from sandbox to production, using the Salesforce CMS export and import feature.")
- [Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layout.htm&type=5&language=en_US)