---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2ca32ee1abdbc852a324bb90bb2276fa564ee148a6c8669505e4b9385f52d5f
title: Create a Segmentation Rule Template (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_segmentation_rule_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_segmentation_rule_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc80bf8fc9004dfaf4caab7a73ea2e2cae1fb2848186009db469abde4ab82afb
description: To create segmentation rules and segregate them based on sales orgs, create segmentation rule templates. When you create a segmentation rule from a template, the rule is automatically applied only to the sales org that’s specified in the template.
products:
  - Consumer Goods
release: "264"
---
# Create a Segmentation Rule Template (Enhanced Model)

To create segmentation rules and segregate them based on sales orgs, create segmentation rule templates. When you create a segmentation rule from a template, the rule is automatically applied only to the sales org that’s specified in the template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62832e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62832e64 ">To create segmentation rule templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62832e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Segmentation Rule Templates**, and then click **New**.
2. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62832e120">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62832e123">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d62832e120 d62832e123 ">Identification</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d62832e120 ">Segmentation Rule Template Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62832e123 ">Name of the segmentation rule template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d62832e120 ">Sales Org</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62832e123 ">
                  <p>Sales org for which you want to create segmentation rules.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> You can select a
                        sales org only if you’re assigned to the org.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d62832e120 ">Update Policy</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62832e123 ">
                  <p>Defines how the segmentation rules created from this template are updated:</p>
                  <ul>
                    <li>On Demand: Segmentation rule updates are manually initiated by clicking the Refresh
                      button.</li>
                    <li>Periodically: Segmentation rules are automatically updated at specific
                      intervals.</li>
                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
3. Save your changes.