---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0e1ca5992c82c877f79da0559b352e2983e3bf65829affbd24f4a0d06243a2b
title: Configure Related Lists for Policies, Events, and Milestones
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_insurance_admin_configure_related_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_insurance_admin_configure_related_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4cfc4b65a6e61c3c339b80d13e2edbb2926d37c289321fa8e46d7f94acc56ba
description: Before you add the Policy and Events and Milestones components to your Account record page, add the components as related lists on the relevant page layouts. To make the lists of insurance policies, claims, events, and milestones available on your custom Account record page, add the lists to the Related Lists sections of the page layouts for the Account, Person Account (if enabled), and Contact objects.
products:
  - Financial Services
release: "264"
---
# Configure Related Lists for Policies, Events, and Milestones

Before you add the Policy and Events and Milestones components to your Account record page, add the components as related lists on the relevant page layouts. To make the lists of insurance policies, claims, events, and milestones available on your custom Account record page, add the lists to the Related Lists sections of the page layouts for the Account, Person Account (if enabled), and Contact objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, open **Object Manager**.
2. Click **Account**, and select **Page Layouts**.
3. For each page layout that you want to add the Insurance Policies list to, select **Related Lists** on the palette. Then drag **Insurance Policies** to the Related Lists section.
4. Save your changes.
5. Similarly, configure related lists for the relevant page layouts for the following objects. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d98243e104-option">Object</th>

            <th style="vertical-align:bottom;text-align:left;" id="d98243e104-desc">Related Lists</th>
          </tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d98243e104-option" id="d98243e117">Account</th>


            <td style="vertical-align:top;" headers="d98243e104-desc d98243e117">Business Milestones</td>


          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d98243e104-option" id="d98243e126">Person Account</th>

            <td style="vertical-align:top;" headers="d98243e104-desc d98243e126">Claims,
              Insurance Policies, Insurance Policy
              Participants,
              Person
              Life Events</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d98243e104-option" id="d98243e135">Contact</th>

            <td style="vertical-align:top;" headers="d98243e104-desc d98243e135">Person Life Events<div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The Person Life Events related list is available only when
                    person accounts are enabled in your org.</div>
                </div>
              </div>
            </td>

          </tr>
        </tbody></table>

#### See Also

- [Work with Events and Milestones](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_work_with_life_events_business_milestones.htm&type=5&language=en_US)