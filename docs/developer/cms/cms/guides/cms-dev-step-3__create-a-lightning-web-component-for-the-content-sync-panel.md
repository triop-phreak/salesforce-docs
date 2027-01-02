---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fef07f100e73c0667a76af068bcc9c1d7c2d81c6d0dc4b3012cca67c509b5d0
title: "Step 3: Create a Lightning Web Component for the Content Sync Panel"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-dev-step-3__create-a-lightning-web-component-for-the-content-sync-panel.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-step-3__create-a-lightning-web-component-for-the-content-sync-panel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d642cfb1c9d303b90bc27125221adeb4495d3f3be4595373647d4441e3e0a085
products:
  - Salesforce CMS
---
# Step 3: Create a Lightning Web Component for the Content Sync Panel

To make the content sync panel, create a Lightning web component that displays the content sync buttons and the status of the sync. The Lightning web component must contain an HTML file, a JavaScript file, and an XML file for configuration.

For information on how to create a Lightning web component, see [Lightning Web Components Dev Guide: Create Lightning Web Components](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.create_components_introduction).

Create these files as part of your Lightning web component.

- HTML

  - Create the page layout, static text for the interface, and display buttons that call the JavaScript methods when clicked.

    - Reference: [Lightning Web Components: HTML Templates](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.create_components_html)
    - Sample: [HTML Lightning Web Component Sample](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-content-sync-panel__sample-html-file.md)

- JavaScript

  - Define the methods that call the Apex methods from [Step 2: Write Apex to Send an HTTP Call to the Connected App](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-step-2__write-apex-to-send-an-http-call-to-the-connected-app.md).

    - Reference: [Lightning Web Components: Component JavaScript File](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.create_components_javascript)
    - Sample: [JavaScript Lightning Web Component Sample](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-content-sync-panel__sample-javascript-file.md)

- XML

  - Configure the Lightning web component so that it can be used as a tab in Salesforce.

    - Reference: [Lightning Web Components: Component Configuration File](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.create_components_meta_file)
    - Sample: [XML Lightning Web Component Sample](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-content-sync-panel__sample-xml-file.md)
