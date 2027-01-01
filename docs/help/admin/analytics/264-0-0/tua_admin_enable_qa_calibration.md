---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: afa63f840c04add4b38daa7418cc87c587b896baabfb03f1ba4c12485bc537d5
title: Enable Q&A Calibration for Tableau Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_admin_enable_qa_calibration.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_qa_calibration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81762bb616975195caea9e338585772ccd90467c7772a2e154c2cec4fdba1341
description: When Q&A Calibration is enabled in Tableau Next, analysts can test, calibrate, and improve responses to questions in Tableau Agent with conversational analytics.
products:
  - Tableau Next
release: "264"
---
# Enable Q&A Calibration for Tableau Agent

When Q&A Calibration is enabled in Tableau Next, analysts can test, calibrate, and improve responses to questions in Tableau Agent with conversational analytics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47402e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47402e54 ">To enable Q&amp;A Calibration :</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47402e54 "><span>Tableau Unmetered Admin or Tableau Next Admin</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. In Tableau Next, click **Administration**, and then click **Settings**.
2. Under General Settings, click **Tableau Next Features**.
3. Turn on **Q&A Calibration**.
    
    To access Q&A Calibration, users need the Tableau Next standard license. To use Q&A Calibration, users will need to be assigned agent access. Users who want to use calibration will need edit permissions for relevant semantic model.