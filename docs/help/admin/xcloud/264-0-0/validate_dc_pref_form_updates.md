---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50a58ec3405d15c6a5ae90aed6315e510f7f4c2bc25e54d0c9f7b5cfd202ad14
title: Validate Updates to a Data 360 Consent Preference Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/validate_dc_pref_form_updates.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.validate_dc_pref_form_updates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ae327b8382ab96064e878ad35b3854f91795f2569ca29a65c2e4206cdee9c57
description: Verify that changes a customer makes to a consent preference form are correctly reflected in Salesforce Data 360.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Validate Updates to a Data 360 Consent Preference Form

Verify that changes a customer makes to a consent preference form are correctly reflected in Salesforce Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Salesforce Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27366e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27366e74 ">To use Preference Manager:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27366e74 ">Use Preference Manager</td>

          </tr>
        </tbody>
      </table>

1. Navigate to the static webpage URL that you created to host your preference form.
2. For a specific contact point, make a change to the preferences and submit the form.
3. In Data 360, go to the Data Explorer tab.
4. Under **Objects**, select **Data Model Object**, and then select **Communication Subscription Consent**.
5. From the list of records, find the contact point that you updated and verify the changes.