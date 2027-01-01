---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de1f759a30999289849defeabd0dde32967b4abe89b877254ed560b8fec1b416
title: Events and Milestones for Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_events_milestones.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_events_milestones.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09f7893deefecf10c960613d5b69b869bef54f15cf087e85a4e28d811b51c978
description: Helps manufacturers track important moments in the lifecycle of assets, accounts, and contacts so service and commercial teams can act at the right time.
products:
  - Manufacturing
release: "264"
---
# Events and Milestones for Manufacturing Cloud

Helps manufacturers track important moments in the lifecycle of assets, accounts, and contacts so service and commercial teams can act at the right time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Use the Events and Milestones component to get a comprehensive view of these events and milestones.

## Use Case

Complex assets pass through delivery, installation, service, warranty, recall, and replacement milestones. When these events aren't tracked, service teams can miss proactive-outreach windows. Events and Milestones captures lifecycle events on Asset, Account, Contact, and Person Account records.

**Impact:** Give service reps and account managers a complete view of asset history and upcoming needs so they can plan timely engagement.

## Key Features

Events and Milestones lets you capture the moments that matter across assets, accounts, and contacts:

- Asset Milestones: Track delivery, service, warranty, and recall events on Asset records.
- Asset Service Console for Manufacturing: Review milestones with warranties, cases, and work orders.
- Business Milestones: Capture events such as mergers, executive changes, and product launches on Account records.
- Person Life Events: Record events such as promotions and relocations on Contact and Person Account records.
- Custom types and icons: Define event and milestone types and choose representative icons.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note An asset milestone type applies to all assets of that type; it can't be defined for only one asset.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40997e118">event type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40997e121">record location</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40997e124">EXAMPLES</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="event type" class="slds-cell-wrap" style="vertical-align:top;" headers="d40997e118 ">Person Life Events </td>

            <td data-label="record location" class="slds-cell-wrap" style="vertical-align:top;" headers="d40997e121 ">Contact and Person Account</td>

            <td data-label="EXAMPLES" class="slds-cell-wrap" style="vertical-align:top;" headers="d40997e124 "><a name="mfg_events_milestones__ul_nck_4yr_5kc"><!-- --></a>
              <ul id="mfg_events_milestones__ul_nck_4yr_5kc">
                <li>Birth</li>

                <li>Graduation</li>

                <li>Relocation</li>

                <li>Retirement</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="event type" class="slds-cell-wrap" style="vertical-align:top;" headers="d40997e118 ">Business Milestones </td>

            <td data-label="record location" class="slds-cell-wrap" style="vertical-align:top;" headers="d40997e121 ">Business Account </td>

            <td data-label="EXAMPLES" class="slds-cell-wrap" style="vertical-align:top;" headers="d40997e124 "><a name="mfg_events_milestones__ul_ock_4yr_5kc"><!-- --></a>
              <ul id="mfg_events_milestones__ul_ock_4yr_5kc">
                <li>Merger &amp; Acquisition</li>

                <li>Executive Change</li>

                <li>New Product Launch</li>

                <li>Market Listing</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="event type" class="slds-cell-wrap" style="vertical-align:top;" headers="d40997e118 ">Asset Milestones </td>

            <td data-label="record location" class="slds-cell-wrap" style="vertical-align:top;" headers="d40997e121 ">Asset</td>

            <td data-label="EXAMPLES" class="slds-cell-wrap" style="vertical-align:top;" headers="d40997e124 "><a name="mfg_events_milestones__ul_pck_4yr_5kc"><!-- --></a>
              <ul id="mfg_events_milestones__ul_pck_4yr_5kc">
                <li>Delivered</li>

                <li>Extended Warranty</li>

                <li>3 Month Service</li>

                <li>Critical Recall</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

- **[Create or Update Event and Milestone Types in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_milestones_type.htm&release=264.0.0&type=5)**  
    Create asset milestones, business milestones, and person life events if the default types don’t meet your business needs. Deactivate and activate the values as needed.
- **[Customize Icons for Asset Milestones in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_milestones_icons.htm&release=264.0.0&type=5)**  
    Choose icons for the life event types, business milestone types, or asset milestone types that you create, or replace the default icons with your own icons. For example, if you create an asset milestone type for Critical Repair, use the icon of a wrench to denote the milestone.
- **[Add the Events and Milestones Component to Asset, Account, and Contact Record Pages](https://help.salesforce.com/s/articleView?id=ind.mfg_milestones_component.htm&release=264.0.0&type=5)**  
    To display asset milestones, life events, or business milestones on the Asset, Contact, or Account record page, add the Events and Milestones component to the page. Configure the visibility of the component and hide the event and milestone types that you don’t want users to see. When you hide an event or milestone type, it doesn’t appear on the component until you add an event or milestone of that type.