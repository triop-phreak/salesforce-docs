---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5907e1b4f266dfedcac74f122fa4b375b50dbc7110465636cd2377bbb6cbffe2
title: Create Business Object APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_creating_business_object_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_creating_business_object_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fa02bf299666f45d4f3091b7c2840130f65e293f0153f7d89f2395c6b885262
description: Use the Business Object API to hold the header information for Business Object APIs for sales orgs.
products:
  - Consumer Goods
release: "264"
---
# Create Business Object APIs

Use the Business Object API to hold the header information for Business Object APIs for sales orgs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

You can create only one Business Object API per object per sales org.

1. From the App Launcher, find and open **Business Object APIs**.
2. On the Business Object APIs home page, click **New**.
3. On the New Business Object API page, provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d110560e97">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d110560e100">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d110560e97 ">Identification</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d110560e100 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d110560e97 ">Business Object API Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d110560e100 ">The business object API name.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d110560e97 ">Sales Org</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d110560e100 ">The&nbsp;sales org&nbsp;to which the Business Object API belongs.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d110560e97 ">Unique Key</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d110560e100 ">
                  <p>The unique key that holds the schema constraints.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This field isn’t shown in the
                        UI.</div>
                    </div>
                  </div>
                </td>

              </tr>
            </tbody>
          </table>
4. Save your changes.