---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b8c9cb886d6d3ac70a1ecc16db7ec46b72ed467815081ae38b96a07a5a0b5ff
title: CMS Connect (HTML)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_cms_connect.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_cms_connect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41b256ee195db794d2b75d5e4fac2988f8ad7c59fab3ec9239263e3e184caef9
description: The CMS Connect (HTML) component lets you display HTML content from a content management system (CMS). After setting up a connection in your CMS Connect workspace, drag a CMS Connect component on a page to render content from that connection.
products:
  - Experiences
release: "264"
---
# CMS Connect (HTML)

The CMS Connect (HTML) component lets you display HTML content from a content management system (CMS). After setting up a connection in your CMS Connect workspace, drag a CMS Connect component on a page to render content from that connection.

Before using the CMS Connect (HTML) component, see [Create a CMS Connection](https://developer.salesforce.com/docs/atlas.en-us.cms_dev.meta/cms_dev/cms_connect_create_connection.htm) in CMS Developer Guide. Then choose **Use in Builder** for the connection you want to use.

![CMS Connect Workspace](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/cms_connect_use_in_builder.png)

1. From the Component panel in Experience Builder, drag a CMS Connect component to the page and location where you want to display it.
2. Select the component. In the property editor, configure its properties.
    
     
    | Property | Details |
    | --- | --- |
    | CMS Source | Select the CMS source that contains the content to display. If no sources are listed, click **Manage Connections** to set one up. |
    | Component Path | Enter the path to the component to display. If the connection has a root path, enter only the component part of the path. For example, if you entered content/capricorn for the root path, enter only banner1 for the component path. If your connection doesn’t have a root path, enter the full path for the component. |
    | Personalization | Select the option to enable personalization for this instance of the CMS Connect (HTML) component. Personalization lets you keep branding and other content consistent between your community and your website. |