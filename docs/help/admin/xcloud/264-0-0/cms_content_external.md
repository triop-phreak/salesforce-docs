---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc2718e869ed604859371ff0174e2a78ac0dc241dc68082647b1188d64f01aa8
title: Use Content from External Providers in Enhanced CMS Workspaces
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/cms_content_external.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.cms_content_external.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59114ea627b8e63ea34e76b87552d80db31ebacdf1416a5d6c16401c08e9f419
description: Connect your external content provider or digital asset management (DAM) system to Salesforce CMS to streamline content creation in enhanced CMS workspaces.
products:
  - Salesforce CMS
  - Cross Cloud
release: "264"
---
# Use Content from External Providers in Enhanced CMS Workspaces

Connect your external content provider or digital asset management (DAM) system to Salesforce CMS to streamline content creation in enhanced CMS workspaces.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

If you use an external content provider or DAM system to store images, videos, documents, or audio files, you can browse and reference these assets directly when creating content in your workspace.

Typically, your external provider creates a managed package that you can install in your org. As part of that process, you must create an instance of the external provider, which appears in the content selector in Salesforce CMS. Refer to your provider's package instructions for more details.

After the package is installed, you can access and use media from the external provider directly in your enhanced CMS workspace.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/images/icon_example.png)

Example For example, lets say you want to use a video from your DAM system in Salesforce CMS. In this case, you click **Add** | **Content** in your enhanced workspace and select **Image**. Then click **Add External Asset**, choose the installed external provider, and select the video.

![Add Content window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/cms_dam.png)

## Trusted URLs

When working with media from external providers, make sure that your org supports the domain used for the external URL. Review the Content Security Policy (CSP) settings in Setup, and add the domain of the hosted content to your org’s trusted URL list. If you don’t add the domain to this list, it can raise security alerts, and users can’t access or preview the content.

#### See Also

- [Create and Manage CMS Content](https://help.salesforce.com/s/articleView?id=xcloud.cms_content_create_manage.htm&release=264.0.0&type=5 "Create and edit content in your CMS and enhanced CMS workspaces without changing what's live in your CMS channels. In enhanced CMS workspaces, clone existing content records of any type, including the content's variants.")
- [Manage Trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&language=en_US)