---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6af06a02eb394b83b1b4d9310f7efa0909c7160255e5d78cf285b781018f6e3
title: Update Quote Context ID on Browser Refresh in Create Media Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_update_quote_context_id_on_browser_refresh_in_create_media_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_update_quote_context_id_on_browser_refresh_in_create_media_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74571274800c393af590fc8f23644c4a331fa2b1c1e8e91bfceb387469c6b164
description: In the Create Media Plan flow, when you enter the details on the Add & Configure Media Placement page and click Next, a quote is created and you’re directed to a page to configure the line items on the Grid. However, if the browser page is refreshed during line item configuration, you’re prompted to create another quote because the context ID still refers to the opportunity instead of the quote. Create a custom Lightning web component and add it to the Flexcard, so that the browser URL references the context ID of the quote.
products:
  - Media
release: "264"
---
# Update Quote Context ID on Browser Refresh in Create Media Plan

In the Create Media Plan flow, when you enter the details on the Add & Configure Media Placement page and click **Next**, a quote is created and you’re directed to a page to configure the line items on the Grid. However, if the browser page is refreshed during line item configuration, you’re prompted to create another quote because the context ID still refers to the opportunity instead of the quote. Create a custom Lightning web component and add it to the Flexcard, so that the browser URL references the context ID of the quote.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: all editions |

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To access Media Cloud advanced features: | MediaCloudPlus Runtime |
| To create, read, update, and delete Flexcards: | Omnistudio Admin |

1. From the App Launcher, find and select **LWC Designer**.
2. To create a custom Lightning web component, click the ![Create custom Lightning web component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_asm_create_lwc_icon.png) icon.
3. Enter the Lightning web component name, and click **Create**.
4. In the Editor, enter this code:
    
    ```
    import { namespaceDotNotation } from "vlocity_cmt/namespaceUtils";
    import { LightningElement, api, track } from 'lwc';
    import { OmniscriptBaseMixin } from 'vlocity_cmt/omniscriptBaseMixin';
    import {
    LOCAL_OMNISCRIPT_ENABLED,
    getOmniJsonData,
    setOmniJsonData,
    getOmniDataMode
    } from "vlocity_cmt/sfiMediaUtility";
    export default class customMediaPlanHandler extends OmniscriptBaseMixin(LightningElement) {
    
    @api osname;
    connectedCallback(){
    getOmniDataMode(this, this.osname);
    if(this.osDataMode === LOCAL_OMNISCRIPT_ENABLED) {
    pubsub.fire("get-os-data", "result", {
    uniqueHandlerKey: "customLWC"
    });
    } else {
    setOmniJsonData(this, {});
    }
    let osData = getOmniJsonData(this, this.osname);
    if(osData && osData.cartId) {
    window.history.pushState(null, null, `/lightning/cmp/${namespaceDotNotation}__vlocityLWCOmniWrapper?c__target=c:vplAdsMediaPlanDetailsEnglish&c__layout=lightning&c__tabLabel=Configure Media Plan&c__tabIcon=custom:custom18&c__ContextId=${osData.cartId}&c__cartId=${osData.cartId}&c__isConfigure=true`);
    }
    }
    
    }
    ```
5. Save your changes.
6. From the App Launcher, find and select **Omnistudio Flexcards**.
7. Select the Flexcards where the handlers are available for the specified media type.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32217e200">Media Type</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32217e203">Flexcard Name</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Media Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d32217e200 ">Digital</td>

                <td data-label="Flexcard Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d32217e203 ">sfiAdsDigitalGrid</td>

              </tr>
              <tr class="">
                <td data-label="Media Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d32217e200 ">Television</td>

                <td data-label="Flexcard Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d32217e203 ">
                  <p>sfiAdsTVGrid</p>
                  <p style="margin-bottom:0;">sfiAdsTvGridChild</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Media Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d32217e200 ">Print</td>

                <td data-label="Flexcard Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d32217e203 ">sfiAdsPrintGrid</td>

              </tr>
              <tr class="">
                <td data-label="Media Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d32217e200 ">Radio</td>

                <td data-label="Flexcard Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d32217e203 ">
                  <p>sfiAdsRadioCalendarGrid</p>
                  <p style="margin-bottom:0;">sfiAdsRadioParentGrid</p>
                </td>

              </tr>
            </tbody>
          </table>
8. Under Pagination Grid, add the custom handler.
9. Click the **Properties** tab of the custom handler that you added.
10. Under Attribute, add the **osname** attribute with the value c-vpl-ads-media-plan-details-english.
11. Save your changes.