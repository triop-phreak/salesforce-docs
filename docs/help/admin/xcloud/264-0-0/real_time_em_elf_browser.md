---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff186487071e8c4246fc8887e9983e1df35eea57c23d9f4a8e206e375d8967e6
title: Event Log File Browser
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/real_time_em_elf_browser.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_elf_browser.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed1ae1c264fe79a972ce39aac97d7809f3687747d333887b7fdc26f0f72d1da3
description: Event Log File (ELF) Browser in Setup gives you quick access to event log files so you can explore and download all of your event log file data.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Event Log File Browser

Event Log File (ELF) Browser in Setup gives you quick access to event log files so you can explore and download all of your event log file data.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:49.504950495049506%">
        <col style="width:50.495049504950494%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">User Permissions Needed </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">To view event log files:</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">View Event Log Files</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">To view Setup:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">View Setup</td>

        </tr>
      </tbody>
    </table>

**Discover Event Log Files**

With ELF browser, you can sort and explore Event Log Files by type, log date, log file length, and more. Easily filter by date and event type to find the data you need. You can access ELF Browser directly from Setup.

**Download Event Log Files directly from ELF Browser**

Download Event Log File data by selecting a date range, clicking the dropdown button to the right of the event log file, and selecting **Download as CSV File**.

Alternatively, use the File Download servlet by adding `/servlet/servlet.FileDownload?file=<ELF_ID_NUMBER>` after your org URL. For example, `https://mycompany.my.salesforce.com/servlet/servlet.FileDownload?file=0ATRM000000dcbH0A0`. The file download begins automatically.

![ELF Browser user interface](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/em_elf_browser_copy.png)

For more information on Event Log Files, see [Using Event Monitoring](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).