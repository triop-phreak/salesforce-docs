---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 763ed69d59d5f0692325afab4f92317076aa2d20798cfd9ace19fa2cb35a2542
title: Create Business Object API Workflows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_create_business_object_api_workflows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_business_object_api_workflows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4a31c82a1f2fa1bf5f4de3a8fd21f0a309ce117582badf2801e9c4c7c4f76cb
description: Create a Business Object (BO) API Workflow record to define the steps applied to an object or sales org, such as transforming promotion JSON into the BO structure.
products:
  - Consumer Goods
release: "264"
---
# Create Business Object API Workflows

Create a Business Object (BO) API Workflow record to define the steps applied to an object or sales org, such as transforming promotion JSON into the BO structure.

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

A Business Object (BO) API Workflow record holds the workflow steps that are defined for a specific business scenario that you can apply on the object or the sales org.

For example, a Business Object API Workflow record that's created for the Promotion object contains Business Object API Workflow Steps to apply on the Promotion object when transforming a simple promotion JSON structure into the BO promotion structure.

1. From the App Launcher, find and open **Business Object API Workflows**.
2. On the Business Object API Workflows home page, click **New**.
3. On the New Business Object API Workflows page, provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <thead class="slds-text-title_caps ">
              <tr><th class="slds-cell-wrap" scope="col" id="d119252e95">Field</th>
              <th class="slds-cell-wrap" scope="col" id="d119252e98">Description</th>
            </tr></thead>
            <tbody><tr class="">
              <td class="slds-cell-wrap" data-label="Field" headers="d119252e95">Business Object API Workflow Name</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d119252e98">The business object API workflow name.</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Field" headers="d119252e95">Description</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d119252e98">The description of the workflow.</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Field" headers="d119252e95">Business Object API</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d119252e98">The business object API record used.</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Field" headers="d119252e95">Unique Key</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d119252e98">The unique key that holds the schema constraints. <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This field isn’t shown on
                      the UI.</div>
                  </div>
                </div>
              </td>
            </tr>
          </tbody></table>
4. Save your changes.