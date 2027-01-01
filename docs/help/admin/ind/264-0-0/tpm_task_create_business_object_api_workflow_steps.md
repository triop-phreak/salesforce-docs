---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69cd1bc4d7f928a4f5d2399c48eb6f77ee8c7bb98accd2493ce1d9cf3c96d6d9
title: Create Business Object API Workflow Steps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_create_business_object_api_workflow_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_business_object_api_workflow_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a96756f8f6e4790d51d4430ce913880886b35c849f7f18dccfd64d99da9f4ec
description: Create a Business Object API Workflow Step record to specify the Apex class, method, and other details that the Promotion API uses to transform incoming data.
products:
  - Consumer Goods
release: "264"
---
# Create Business Object API Workflow Steps

Create a Business Object API Workflow Step record to specify the Apex class, method, and other details that the Promotion API uses to transform incoming data.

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

Business Object API Workflow Steps are Apex-callable classes responsible for applying transformations on an object. Each Business Object API Workflow Steps record contains information on the callable Apex class that implements the Business Object API Workflow Steps.

Optionally, the record contains the action that's passed to the callable class.

1. From the App Launcher, find and open **Business Object API Workflow Steps**.
2. On the Business Object API Workflow Steps home page, click **New**.
3. On the New Business Object API Workflow Step page, provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <thead class="slds-text-title_caps ">
              <tr><th class="slds-cell-wrap" scope="col" id="d32730e95">Field</th>
              <th class="slds-cell-wrap" scope="col" id="d32730e98">Description</th>
            </tr></thead>
            <tbody><tr class="">
              <td class="slds-cell-wrap" data-label="Field" headers="d32730e95">Business Object API Workflow Step Name</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d32730e98">The name of the Business Object API Workflow Step.</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Field" headers="d32730e95">Description</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d32730e98">The description of the features of the workflow step.</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Field" headers="d32730e95">Entity</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d32730e98">Defines the relationship with the Business Object API Entity.<div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This field is
                      shown only if Location is Input.</div>
                  </div>
                </div>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Field" headers="d32730e95">Classname</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d32730e98">Defines the callable class that implements the Business Object API Workflow
                Step.</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Field" headers="d32730e95">Method</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d32730e98">
                <p>Defines the method to pass to the workflow step.</p>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Field" headers="d32730e95">Sales Org</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d32730e98">The&nbsp;sales org&nbsp;to which the Business Object API Workflow Step belongs. If this field
                is empty, this Business Object API Workflow Step is considered as the default option for the
                defined business object across all sales orgs.<div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Ensure that&nbsp;Business Object API
                      Workflow&nbsp;and Business Object API Workflow Steps belong to the same sales org.
                    </div>
                  </div>
                </div>
              </td>
            </tr>
          </tbody></table>
4. Save your changes.