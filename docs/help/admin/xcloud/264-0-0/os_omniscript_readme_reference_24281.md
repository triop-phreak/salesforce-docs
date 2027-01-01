---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20a75c6b38c7ade7ef656e5a6a6302ca963b376d0715f0a87fe6f561454a6d3a
title: Omniscript ReadMe Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omniscript_readme_reference_24281.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_readme_reference_24281.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1afcb4fbaf1fcd5bf85700a85a453f59f9c0d832e2b1f67f1d198553c469ee76
description: This page lists the Lightning web components ReadMes available for Omniscripts. Extend Lightning web components to add custom behavior and styling.
products:
  - Omnistudio
release: "264"
---
# Omniscript ReadMe Reference

This page lists the Lightning web components ReadMes available for Omniscripts. Extend Lightning web components to add custom behavior and styling.

All Omnistudio component HTML, CSS, and read-me files are available when you

[Set Up Your Environment to Customize Omniscript Elements](https://help.salesforce.com/s/articleView?id=xcloud.os_standard_set_up_your_environment_for_customizing_omniscript_elements.htm&release=264.0.0&type=5 "Set up your developer environment by downloading the Omniscript elements that you want to customize and by deploying these elements in a Salesforce org."). Check the folder for each component to find these files.

## Base Component ReadMes

LWC Omniscript elements extend the base components in this table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73985e53">
              <p style="margin-bottom:0;">LWC</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73985e59">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="LWC" class="slds-cell-wrap" style="vertical-align:top;" headers="d73985e53 ">
              <p style="margin-bottom:0;">Omniscript Atomic Element</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73985e59 ">
              <p style="margin-bottom:0;">The base component for Omniscript Input elements.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="LWC" class="slds-cell-wrap" style="vertical-align:top;" headers="d73985e53 ">
              <p style="margin-bottom:0;">Omniscript Base Action</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73985e59 ">
              <p style="margin-bottom:0;">The base component for Omniscript Action elements.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="LWC" class="slds-cell-wrap" style="vertical-align:top;" headers="d73985e53 ">
              <p style="margin-bottom:0;">Omniscript Base Element</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73985e59 ">
              <p style="margin-bottom:0;">The base component for LWC Omniscript.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="LWC" class="slds-cell-wrap" style="vertical-align:top;" headers="d73985e53 ">
              <p style="margin-bottom:0;">Omniscript Group Element</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73985e59 ">
              <p style="margin-bottom:0;">The base component for Omniscript Group elements.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Mixin ReadMes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73985e148">
              <p style="margin-bottom:0;">LWC</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73985e154">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="LWC" class="slds-cell-wrap" style="vertical-align:top;" headers="d73985e148 ">
              <p style="margin-bottom:0;">Omniscript Base Mixin</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73985e154 ">
              <p style="margin-bottom:0;">Enables custom LWCs that do not override an Omniscript element's LWC to interact with Omniscript through the Custom LWC element. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_extend_the_omniscriptbasemixin_component_17717.htm&amp;release=264.0.0&amp;type=5" title="Enable a custom Lightning web component to interact with an Omniscript by extending the OmniscriptBaseMixin component. The OmniscriptBaseMixin includes methods to update an Omniscript's data JSON, pass parameters, and more.">Extend the OmniscriptBaseMixin Component</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="LWC" class="slds-cell-wrap" style="vertical-align:top;" headers="d73985e148 ">
              <p style="margin-bottom:0;">Omniscript Options Mixin</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73985e154 ">
              <p style="margin-bottom:0;">Provides options logic for any LWC in Omniscript.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="LWC" class="slds-cell-wrap" style="vertical-align:top;" headers="d73985e148 ">
              <p style="margin-bottom:0;">Omniscript Validation</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73985e154 ">
              <p style="margin-bottom:0;">Provides validation options to any LWC in Omniscript.</p>
            </td>

          </tr>
        </tbody>
      </table>