---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e2d2a07e42426eb347c4a5c2e30520953dcc5c61ea313b2682c51d48e26480ab
title: Broken Images on Documentation Pages
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-community-manager/troubleshooting-broken-images-on-documentation-pages.md
canonical_url: https://docs.mulesoft.com/api-community-manager/troubleshooting-broken-images-on-documentation-pages
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 29f2a24fe789b3031a2b6373b19e43caf898a06b3624549878b53a1e9c7562d7
description: MuleSoft Documentation Site
products:
  - API Community Manager
latest: true
---
---
product: API Community Manager
---

# Broken Images on Documentation Pages

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Images uploaded to Exchange with the Markdown editor are stored in Exchange.

If your community shows a broken image on an API documentation page, and the image displays
correctly on the API documentation page in Exchange, follow these steps:

1.  If the image is stored in Exchange, make the Exchange API version asset public so the image can
    be rendered in your community.

2.  If the image is stored on a web location outside Exchange, such as S3 or Dropbox:

    1.  Open Salesforce setup.

    2.  Open your community’s content security policy (CSP) trusted sites list.

    3.  Ensure that the list includes the image site domain.

    4.  Because some file-sharing services resolve URLs through multiple redirects, ensure that the
        list includes the domain of the final URL.

To learn if any content in any component or page of the community is blocked by the content security
policy:

1.  Open the API Community Manager control panel.

    If you don’t see **API Community Manager** in **App Launcher**, follow
    [Enable API Community Manager Control Panel](https://docs.mulesoft.com/api-community-manager/manual-setup#enable-api-community-manager-control-panel).

2.  Click **Shortcuts to applications** and select **Site Builder**.

3.  Click **Preview**.

4.  Open the page that contains the content.

To inspect the URLs the browser loads when rendering a community page, use the browser developer
tools.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
