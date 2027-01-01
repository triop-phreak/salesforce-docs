---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ef6dc166a5d68e553a2100d583cf55ce81eed1e33c8cc52792cd4fd03440708
title: Install the Media Pacing App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_mark_media_pacing_app_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_mark_media_pacing_app_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9463971b5915660111e30fa96e200c6a0bc89fbc91309fa59b12508a2a801d7
description: The Media Pacing app provides an overview of how well your media campaigns are pacing based on already defined data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Install the Media Pacing App

The Media Pacing app provides an overview of how well your media campaigns are pacing based on already defined data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66208e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66208e38 ">To install Marketplace apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66208e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

In order to install this app, you must have the Media Transparency Center (MTC) enabled in your account. MTC is a premium feature. If you’re interested in purchasing MTC, contact your Marketing Cloud Intelligence Account Manager. No configuration is needed with this app. You only download it to your workspace.

1. In Marketing Cloud Intelligence, on the Marketplace tab, select **Apps**.
2. Select the app and click **Get it Now**.
    
    After the app installs it’s immediately ready to use, no further configuration is required.

Installing the Media Pacing app creates 33 underlying entities:

- 25 calculated measurements
- 4 calculated dimensions
- 4 highlighting rules
- 1 insights bot

To customize the calculations and align them to your own business logic, modify the underlying entities. For example, if you want to only consider a result of the calculation to be 'over pacing’ when it’s greater or equal to 115%, edit the calculated measurement.

![edit\_calculated\_measurement](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_media_pacing_calc.png)