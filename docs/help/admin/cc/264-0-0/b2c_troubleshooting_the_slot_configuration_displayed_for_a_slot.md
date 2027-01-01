---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c40f42bbad22ab16977d3eeb098a888b0f556fa82c8febcb711080dc260fec06
title: Troubleshooting the Slot Configuration Displayed for a Slot in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_troubleshooting_the_slot_configuration_displayed_for_a_slot.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_troubleshooting_the_slot_configuration_displayed_for_a_slot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e33b9103500423bf05358560071ba8c73598e4a571c6b6360615680ad662a72
description: This topic describes what determines the content slot configuration that appears for a content slot and best practice information.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Troubleshooting the Slot Configuration Displayed for a Slot in B2C Commerce

This topic describes what determines the content slot configuration that appears for a content slot and best practice information.

## Default Slot Configuration

The best practice is to always have a default slot configuration. This is the most effective way to make sure that the promotional space on your site is always available.

## Single Slot Configuration

The following table appears when a single configuration is shown or hidden.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56769e55">Default?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56769e58">Schedule</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56769e61">Displayed?</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Default?" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e55 ">No</td>

            <td data-label="Schedule" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e58 ">No</td>

            <td data-label="Displayed?" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e61 ">
              <p>No</p>
              <p style="margin-bottom:0;">When a configuration isn't the default, and has no schedule, it doesn't
                show.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Default?" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e55 ">Yes</td>

            <td data-label="Schedule" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e58 ">No</td>

            <td data-label="Displayed?" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e61 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">When a configuration is the default and has no schedule, it shows.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Multiple Slot Configurations

Factors such as default, schedule, rank, and customer groups all impact which slots show. For example, if a slot has the customer group Everyone, it always has lower precedence than slots with other customer groups.

The following table shows some interactions between two or more configurations, which slot is shown or hidden. The table uses the concept of slot configurations X and Y to illustrate this.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56769e133">X Default?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56769e136">Y Default?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56769e139">X Schedule</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56769e142">Y Schedule</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56769e145">Rank</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56769e149">Displayed?</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="X Default?" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e133 ">No</td>

            <td data-label="Y Default?" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e136 ">No</td>

            <td data-label="X Schedule" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e139 ">No</td>

            <td data-label="Y Schedule" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e142 ">No</td>

            <td data-label="Rank" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e145 ">No</td>

            <td data-label="Displayed?" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e149 ">
              <p>Neither configuration appears. </p>
              <p style="margin-bottom:0;">When configurations have no schedule, and no default, then nothing shows
                on the slot </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="X Default?" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e133 ">Yes</td>

            <td data-label="Y Default?" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e136 ">No</td>

            <td data-label="X Schedule" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e139 ">No</td>

            <td data-label="Y Schedule" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e142 ">No</td>

            <td data-label="Rank" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e145 ">No</td>

            <td data-label="Displayed?" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e149 ">
              <p>X appears because it's the default.</p>
              <p style="margin-bottom:0;">When configurations have no schedule, the default wins.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="X Default?" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e133 ">Yes</td>

            <td data-label="Y Default?" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e136 ">No</td>

            <td data-label="X Schedule" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e139 ">No</td>

            <td data-label="Y Schedule" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e142 ">Yes</td>

            <td data-label="Rank" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e145 ">No</td>

            <td data-label="Displayed?" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e149 ">
              <p>Y appears because it's scheduled, even if it's not the default.</p>
              <p style="margin-bottom:0;">When the schedule selects one configuration, that one wins.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="X Default?" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e133 ">Yes</td>

            <td data-label="Y Default?" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e136 ">No</td>

            <td data-label="X Schedule" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e139 ">Yes</td>

            <td data-label="Y Schedule" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e142 ">Yes</td>

            <td data-label="Rank" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e145 ">No</td>

            <td data-label="Displayed?" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e149 ">
              <p>X appears, assuming X is the last configuration edited.</p>
              <p style="margin-bottom:0;">When the schedule selects both configurations, the latest edited one
                wins. To control how the tie is broken, then rank the slot
                configurations.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="X Default?" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e133 ">Yes</td>

            <td data-label="Y Default?" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e136 ">No</td>

            <td data-label="X Schedule" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e139 ">Yes</td>

            <td data-label="Y Schedule" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e142 ">Yes</td>

            <td data-label="Rank" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e145 ">X:10, Y:20</td>

            <td data-label="Displayed?" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e149 ">
              <p>X appears because 10 beats 20 as the lowest rank</p>
              <p style="margin-bottom:0;">When the schedule selects both, the one with lowest rank wins and any
                rank beats no rank. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="X Default?" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e133 ">Yes</td>

            <td data-label="Y Default?" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e136 ">No</td>

            <td data-label="X Schedule" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e139 ">Yes</td>

            <td data-label="Y Schedule" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e142 ">Yes</td>

            <td data-label="Rank" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e145 ">X:10, Y:10</td>

            <td data-label="Displayed?" class="slds-cell-wrap" style="vertical-align:top;" headers="d56769e149 ">
              <p>Y appears because it was the last one edited.</p>
              <p style="margin-bottom:0;">When the schedule selects both configurations and they have the same
                rank, the latest edited one wins.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Multiple Slot Configurations and A/B Testing

If two configurations exist, the schedule selects both, both have same or no rank, but one configuration is the target of an A/B test segment, which slot configuration appears?

- If the A/B test segment experience selects the related slot configuration, then that slot configuration shows.
- If the A/B test control group is running, the last edited slot configuration wins, even if it happens to be the one related to the A/B test.

With all other things being equal, Salesforce B2C Commerce selects the last edited configuration. The fact that this configuration is also the target of an A/B test doesn't play a role here because that schedule is never used for the A/B test.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Make sure the configuration that is a target of an A/B test doesn't have a continuous schedule that can make it visible on other cases.

## Related Links

[Content Slot Processing](https://help.salesforce.com/s/articleView?id=cc.b2c_content_slot_processing.htm&release=264.0.0&type=5 "Salesforce B2C Commerce scans all cartridges that are in the custom cartridge path for available templates.")