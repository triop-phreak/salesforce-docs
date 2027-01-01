---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52a1a34cffa0bdbcdbc893dbdf6bb06d7c3ee0940b82710514854926082f5474
title: Developer Console Command Line Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/code_dev_console_command_line.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.code_dev_console_command_line.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c3b23edfca2de56b33504baf52a2cd30566584fb67c1318c82c6acd47de9a9d
description: The Developer Console includes a command line for various useful commands.
products:
  - Salesforce Platform
release: "264"
---
# Developer Console Command Line Reference

The Developer Console includes a command line for various useful commands.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Command</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Parameters</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Description</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <code>commands</code>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">None</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">A list of all commands.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <code>exec &lt;Apex
                            statements&gt;</code>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><code>&lt;Apex statements&gt;</code>: One or
            more Apex statements.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Executes the <code>&lt;Apex
                                statements&gt;</code> and generates a log.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <code>exec [-o | -r]</code>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">None</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><code>-o</code>: Opens the Enter Apex Code
              window.</p>
            <p style="margin-bottom:0;"><code>-r</code>: Executes the
              code in the Enter Apex Code window and generates a log.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <code>find &lt;string&gt;</code>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><code>&lt;string&gt;</code>: A string of
            characters.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Searches the log for a string.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <code>help</code>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">None</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Explains how to get information about commands. </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <code>man &lt;command&gt;</code>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><code>&lt;command&gt;</code>: A Command Line
            Window command.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Displays the description of the command.</td>

        </tr>
      </tbody>
    </table>