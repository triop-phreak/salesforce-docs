---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 059fe0f0a597c6f1ddc0da7a59abb25c19d1b2ba1f7e3d703a00cb8f8a073e6e
title: Action Grid State LWC Card Template (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_action_grid_state_lwc_card_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_action_grid_state_lwc_card_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3206f21dbc55976576c3d5d2bf69940181506288ea646f62c3511b09e30bb556
description: For the managed package runtime, this page contains the Action Grid State LWC Card Template ReadMe for each Vlocity release.
products:
  - Omnistudio
release: "264"
---
# Action Grid State LWC Card Template (Managed Package)

For the managed package runtime, this page contains the Action Grid State LWC Card Template ReadMe for each Vlocity release.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

## Vlocity Insurance and Health Spring '20

The _ActionGridState LWC Card Template_ displays a list of actions. The header includes a title set by a session variable. The body is a single column of actions where each row displays an action icon followed by the action label.

## Available ActionGridState Features

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d191743e62">
              <p style="margin-bottom:0;">Feature</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d191743e68">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d191743e62 ">
              <p style="margin-bottom:0;">theme</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191743e68 ">
              <p style="margin-bottom:0;">Specifies which theme to use, slds or nds.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d191743e62 ">
              <p style="margin-bottom:0;">title</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191743e68 ">
              <p style="margin-bottom:0;">If the session <code>title</code> variable is
                set, it displays as the card title. If the session title variable is not
                set, a card title is not shown.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d191743e62 ">
              <p style="margin-bottom:0;">actions</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d191743e68 ">
              <p style="margin-bottom:0;">Lists the actions configured. Actions display as a vertical list. Each
                row has an action icon followed by the action label.</p>
            </td>

          </tr>
        </tbody>
      </table>