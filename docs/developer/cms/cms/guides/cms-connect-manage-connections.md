---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9397436c15cfa298979f10b7f771cfa7c20907851e72dade167981683d15bbb6
title: Manage CMS Connections
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-connect-manage-connections.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-connect-manage-connections.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e3de22c594f7d3693a1c085811d2753168c36cedfd7474a077cecd7015d58c3
products:
  - Salesforce CMS
---
# Manage CMS Connections

You can enable and disable CMS Connect connections and change their load order.

## Change the Load Order of CMS Connections

If your site has multiple CMS connections, you can decide the order in which they load. The order mostly affects any CSS and JavaScript in your connections. Consider their dependencies on each other, and set the load order accordingly.

For example, suppose one of your connections has the JavaScript library jquery, and another connection relies on jquery. Set the connection with jquery to load first so that the other one can load.

Header and footer always render first regardless of the load order of your connections.

## Disable and Enable CMS Connections

You can’t delete a CMS connection after it’s been created, but you can disable it. Disabling a connection means:

- Its content isn’t rendered
- Its load order is ignored when connections are loaded

If you try to add content to a page for a connection that’s disabled, you get an error message.

1.  Open Experience Workspaces.
2.  Click **Content Management** | **CMS Connect**.
3.  Click ![Action selection arrow](https://developer.salesforce.com/docs/media/cms_arrow_select.png) next to the connection that you want, and choose **Enable** or **Disable**.
