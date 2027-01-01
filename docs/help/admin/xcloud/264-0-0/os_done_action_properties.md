---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 704c343d4f4bb4edc0c8af3cdccef3b600e301b977f3329d035e006fc47d97e6
title: Done Action Properties (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_done_action_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_done_action_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07b0eb8430e2df8e88dc3f6fd1a484edca7e9b4947fad7d10496e86c6b400fdd
description: For the managed package runtime, this page contains information on Done Action Properties.
products:
  - Omnistudio
release: "264"
---
# Done Action Properties (Managed Package)

For the managed package runtime, this page contains information on Done Action Properties.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66399e46">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66399e52">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d66399e46 ">
            <p style="margin-bottom:0;">Option Source</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66399e52 ">
            <p>Where the user is sent when the Omniscript completes:</p>
            <ul>
              <li>
                <p>Redirect — Navigates to an HTML template.</p>
              </li>

              <li>
                <p>SObject — Navigates to a Salesforce object.</p>
              </li>

              <li>
                <p>URL — Navigates to an external web page.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d66399e46 ">
            <p style="margin-bottom:0;">Source</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66399e52 ">
            <p>Depends on the <strong class="uicontrol">Option Source</strong> selection:</p>
            <ul>
              <li>
                <p>If you selected&nbsp;Redirect, leave this property blank and use
                  the&nbsp;<strong class="uicontrol">Redirect Page
                    Name</strong>&nbsp;and&nbsp;<strong class="uicontrol">Redirect Template URL</strong>
                  properties.</p>
              </li>

              <li>
                <p>If you selected&nbsp;SObject, enter&nbsp;<code>%ContextId%</code>&nbsp;to redirect to the record from which the
                  script launched.</p>
              </li>

              <li>
                <p>If you selected&nbsp;URL, enter the page and parameters. For
                  example,&nbsp;<code>MyTestPage?Id=%ContextId%</code> navigates to an internal page
                  and&nbsp;<code>http://www.vlocity.com</code>
                  navigates to an external page.</p>
                <p>Beginning with Vlocity Summer '19, you can pass percentage signs in
                  the URL by replacing the percentage sign in the URL with the variable
                  <samp class="parmname">$Vlocity.Percent</samp>.
                </p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d66399e46 ">
            <p style="margin-bottom:0;">Redirect Page Name</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66399e52 ">
            <p style="margin-bottom:0;">Name of the HTML template page, for example <code>mobileDone</code>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d66399e46 ">
            <p style="margin-bottom:0;">Redirect Template URL</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66399e52 ">
            <p>URL of the HTML template, for example <code>vlcMobileConfirmation.html</code>.</p>
            <p style="margin-bottom:0;">Beginning with Vlocity Summer '19, you can pass percentage signs in the URL
              by replacing the percentage sign in the URL with the variable
              <samp class="parmname">$Vlocity.Percent</samp>.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d66399e46 ">
            <p style="margin-bottom:0;">Console Tab Label</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66399e52 ">
            <p style="margin-bottom:0;">Modifies the text that displays in the label of the console tab. By default,
              this is set to&nbsp;<code>New</code>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d66399e46 ">
            <p style="margin-bottom:0;">Outcome</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66399e52 ">
            <p style="margin-bottom:0;">If event tracking is enabled, specifies the value to be logged in the event
              tracking object. You can use merge fields to specify the value to be
              assigned.</p>
          </td>

        </tr>
      </tbody>
    </table>