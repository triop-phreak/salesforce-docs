---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be65bd888ede432cddaa42d2cc3b636c38e466ffa49809d49fdf6f8e7bebfec4
title: Send Flash Message Marketing Flow Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_mktg_send_flash_message.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_send_flash_message.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a89dbd78b030986aa2efa2ead2abfa7451e1d64b13a5cabd044ff24731a70ff0
description: The Send Flash Message action element sends a flash notification from your Salesforce CMS to users of your app.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Send Flash Message Marketing Flow Element

The Send Flash Message action element sends a flash notification from your Salesforce CMS to users of your app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud <strong class="uicontrol">Advanced</strong> Edition, and in <strong class="uicontrol">Starter</strong> and <strong class="uicontrol">Pro Suite</strong> Editions. Your edition determines the options that you have.</td></tr></tbody></table>

## Set Input Values

Select the segment from the campaign record or from the flow’s Start element and enter the input values.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:26.10966057441253%">
          <col style="width:73.89033942558747%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d280309e87">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d280309e90">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d280309e87 "><strong class="uicontrol">Label</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d280309e90 ">
              <p style="margin-bottom:0;">A unique name for the flash notification. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d280309e87 "><strong class="uicontrol">API Name</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d280309e90 ">
              <p style="margin-bottom:0;">The flash notification’s unique API name, generated automatically based on the label. The
                requirement for uniqueness applies only to elements within the current flow. Two elements
                can have the same API name, provided they're used in different flows. An API name can
                include underscores and alphanumeric characters without spaces. It must begin with a letter
                and can’t end with an underscore. It also can’t have two consecutive underscores. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d280309e87 "><strong class="uicontrol">Description</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d280309e90 ">
              <p style="margin-bottom:0;">A description of the flash notification, for your own reference. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d280309e87 "><strong class="uicontrol">Sender App</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d280309e90 ">
              <p>The app to send the flash notification from.</p>
              <p style="margin-bottom:0;">Configure your apps in the Unified Messaging section of Setup.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Configure the Flash Notification

Select [variable resources](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources_variable.htm&type=5&language=en_US) for the title, message, action, and action URL.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:26.10966057441253%">
          <col style="width:73.89033942558747%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d280309e173">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d280309e176">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d280309e173 "><strong class="uicontrol">Title</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d280309e176 ">
              <p style="margin-bottom:0;">The title for the flash notification. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d280309e173 "><strong class="uicontrol">Subtitle</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d280309e176 ">
              <p style="margin-bottom:0;">The subtitle for the flash notification. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d280309e173 "><strong class="uicontrol">Message</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d280309e176 ">
              <p style="margin-bottom:0;">The text for the flash notification.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d280309e173 "><strong class="uicontrol">Action</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d280309e176 ">
              <p style="margin-bottom:0;">The action that occurs when a user taps the flash notification. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d280309e173 "><strong class="uicontrol">Action URL</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d280309e176 ">
              <p style="margin-bottom:0;">The link that opens when a user taps the flash notification. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d280309e173 "><strong class="uicontrol">Audience</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d280309e176 ">
              <p>The app users to receive the flash notification.</p>
              <p style="margin-bottom:0;">To select an audience, first choose a sender app. Publish your audiences in the Unified
                Messaging section of Setup.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d280309e173 "><strong class="uicontrol">Sound</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d280309e176 ">
              <p>The sound to play when a device receives the flash notification.</p>
              <p style="margin-bottom:0;">Available separately for iOS and Android configurations.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d280309e173 "><strong class="uicontrol">Custom Sound</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d280309e176 ">
              <p>The name of a custom sound file in your app.</p>
              <p style="margin-bottom:0;">The sound plays when a device receives the flash notification.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d280309e173 "><strong class="uicontrol">Media URL</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d280309e176 ">
              <p style="margin-bottom:0;">The URL of the media to show with the flash notification.</p>
            </td>

          </tr>
        </tbody>
      </table>