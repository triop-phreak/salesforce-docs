---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c26cff455e1bd682f99b09c0854cd569814a3a13c9bce12371424e354faa4a4a
title: Flows for Revenue Schedules for Media
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_revenue_schedule_setup_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_revenue_schedule_setup_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f87167ac313e0e44988848c5e6f955971fd259b1a84dc545a947294492f0e9b1
description: Revenue Schedules for Media provides preconfigured flows to create or update ad opportunities and ad opportunity product records. These flows automate the process of creating the required records for media business-specific revenue schedules. Admins must activate the preconfigured flows. Based on the company's business requirements, admins can customize and extend the flows based on their requirements.
products:
  - Media
release: "264"
---
# Flows for Revenue Schedules for Media

Revenue Schedules for Media provides preconfigured flows to create or update ad opportunities and ad opportunity product records. These flows automate the process of creating the required records for media business-specific revenue schedules. Admins must activate the preconfigured flows. Based on the company's business requirements, admins can customize and extend the flows based on their requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71697e61">Flow Template</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71697e64">Purpose</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Flow Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d71697e61 ">Create or Update Ad Opportunity</td>

          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d71697e64 ">The record-triggered flow is automatically run when an opportunity is created or
            an opportunity's name is changed. The flow either creates ad opportunity for the new
            opportunity or updates the name of the ad opportunity related to the updated
            opportunity.</td>

        </tr>
        <tr class="">
          <td data-label="Flow Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d71697e61 ">Create or Update Ad Opportunity Products</td>

          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d71697e64 ">
            <p>The record-triggered flow is automatically run when an opportunity product is
              created or updated. For new opportunity products, the flow creates the a related ad
              opportunity product. For updated opportunity products, the flow updates the ad
              requested quantity and name of the related ad opportunity product.</p>
            <p>The flow has
              built-in logic to:</p>
            <ul>
              <li> Create an ad opportunity if the triggering opportunity products related
                opportunity doesn't have a corresponding ad opportunity.</li>

              <li>Decide whether the new ad opportunity product must be associated with an
                existing ad opportunity or the new ad opportunity created by the flow.</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [_Salesforce Help_: Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&language=en_US)