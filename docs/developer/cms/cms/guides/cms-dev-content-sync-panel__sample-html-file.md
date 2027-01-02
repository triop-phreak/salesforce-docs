---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4bd12ed2e1bf9b803e2853ee5377253e00a329b66d443241886b46a491224ff8
title: HTML Lightning Web Component Sample
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-dev-content-sync-panel__sample-html-file.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-content-sync-panel__sample-html-file.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9352ff1d863adb31f45c8515b130cf85064e7d653941d2d91c9fb8c9048241c
products:
  - Salesforce CMS
---
# HTML Lightning Web Component Sample

This sample shows the HTML portion of a Lightning web component for a content sync panel. The HTML creates the page layout and static text with directions for the two buttons that call JavaScript when clicked.

```html
<template>
  <div>
    <div class="slds-page-header">
      <div class="slds-page-header__row">
        <div class="slds-page-header__col-title">
          <div class="slds-media">
            <div class="slds-media__figure">
              <span
                class="slds-icon_container slds-icon-utility-connected_apps"
                title="opportunity"
              >
                <svg class="slds-icon slds-page-header__icon" aria-hidden="true">
                  <use
                    xlink:href="/assets/icons/standard-sprite/svg/utility.svg#connected_apps"
                  ></use>
                </svg>
              </span>
            </div>
            <div class="slds-media__body">
              <div class="slds-page-header__name">
                <div class="slds-page-header__name-title">
                  <h1>
                    <span class="slds-page-header__title slds-truncate" title="CMS Control Panel"
                      >CMS Control Panel</span
                    >
                  </h1>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="slds-p-top_small slds-grid slds-wrap slds-gutters">
      <div class="slds-col slds-size_1-of-1 slds-medium-size_1-of-2">
        <lightning-card>
          <h3 slot="title">
            <lightning-icon icon-name="standard:marketing_actions" size="small"></lightning-icon>
            Marketing Cloud
          </h3>

          <div class="slds-p-horizontal_small">
            <p>
              Welcome to the Salesforce CMS Control Panel. Use the buttons below to ensure the CMS
              content is updated in the appropriate location.
            </p>
            <ul class="slds-p-top_small">
              <li>
                Use the Refresh Marketing Cloud button to refresh the content that has been sent to
                Marketing Cloud.
              </li>
            </ul>

            <div class="slds-p-top_small">
              <p>Current Status: {mcStatus}</p>
              <p if:true="{mcResponse}">Last Marketing Cloud build stats: {mcResponse}</p>
            </div>
          </div>

          <div slot="footer">
            <lightning-button
              variant="brand"
              onclick="{handleMarketingCloudRebuildClick}"
              disabled="{waitingOnMarketingCloud}"
              label="Refresh Marketing Cloud"
            >
            </lightning-button>
          </div>
        </lightning-card>
      </div>
      <div class="slds-col slds-size_1-of-1 slds-medium-size_1-of-2">
        <lightning-card>
          <h3 slot="title">
            <lightning-icon icon-name="utility:connected_apps" size="small"></lightning-icon>
            Heroku
          </h3>

          <div class="slds-p-horizontal_small">
            <p>
              Welcome to the Salesforce CMS Control Panel. Use the buttons below to ensure the CMS
              content is updated in the appropriate location.
            </p>
            <ul class="slds-p-top_small">
              <li>Use the Rebuild Heroku App button to rebuild the blog hosted on Heroku.</li>
            </ul>

            <div class="slds-p-top_small">
              <p>Current Status: {herokuStatus}</p>
              <p if:true="{herokuResponse}">Last Heroku build stats: {herokuResponse}</p>
            </div>
          </div>

          <div slot="footer">
            <lightning-button
              ing-button
              variant="brand"
              onclick="{handleHerokuRebuildClick}"
              disabled="{waitingOnHeroku}"
              label="Rebuild Heroku App"
            >
            </lightning-button>
          </div>
        </lightning-card>
      </div>
    </div>
  </div>
</template>
```

**See Also**

- [_Lightning Web Components_: HTML Templates](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.create_components_html)
