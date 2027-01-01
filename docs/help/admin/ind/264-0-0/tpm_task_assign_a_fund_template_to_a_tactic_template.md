---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0f510c211e573f63d99572e08c4311adc611129795dba71840584d632726924
title: Assign a Fund Template to a Tactic Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_assign_a_fund_template_to_a_tactic_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_assign_a_fund_template_to_a_tactic_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4c4faf16cdeb38edff3c21e05e072e8f6e60f2cf8abd7c07c47f0d9954d15d3
description: View the list of all fund templates that are assigned to a tactic template from the Fund Templates related list. When adding a record or editing an existing record, you can configure one of the assigned templates as the default fund template.
products:
  - Consumer Goods
release: "264"
---
# Assign a Fund Template to a Tactic Template

View the list of all fund templates that are assigned to a tactic template from the Fund Templates related list. When adding a record or editing an existing record, you can configure one of the assigned templates as the default fund template.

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

1. From the App Launcher, find and select **Tactic Templates**.
2. On the Tactic Template page, select the tactic template to which you want to assign the fund template.
3. Click **Related**.
4. Go to **Fund Templates** | **New**.
5. On the New Tactic Template Fund Template page, enter the required details, and then save your changes.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <thead class="slds-text-title_caps ">
              <tr><th class="slds-cell-wrap" scope="col" id="d26385e104">Identification</th>
              <th class="slds-cell-wrap" scope="col" id="d26385e107">&nbsp;</th>
            </tr></thead>
            <tbody><tr class="">
              <td class="slds-cell-wrap" data-label="Identification" headers="d26385e104">Tactic Template</td>
              <td class="slds-cell-wrap" data-label="" headers="d26385e107">Tactic template to which the fund template is assigned. This field is
                auto-populated.</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Identification" headers="d26385e104">Fund Template</td>
              <td class="slds-cell-wrap" data-label="" headers="d26385e107">
                <p>Fund template that's assigned to the tactic template.</p>
                <p>Only active fund templates are available for selection. Ensure that the fund template and
                  tactic template belong to the same sales organization.</p>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> You can't add the same fund template twice—duplicate values aren't allowed.</div>
                  </div>
                </div>

              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Identification" headers="d26385e104">Default</td>
              <td class="slds-cell-wrap" data-label="" headers="d26385e107">Indicates whether the template is the default fund template for the tactic
                template.<div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> You can add only one fund template as the default template.</div>
                  </div>
                </div>
              </td>
            </tr>
          </tbody></table>