---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adcc9542577c3ad1d5978ae905de994b00e4f649c45ede030c850ed220fd34ad
title: Review Marketing Consent Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_consent_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 026f765d9c748b647c5077c9831042071e87b8408c10e28cb37bf614b4e28075
description: You can review consent statuses on individual record pages in Marketing Cloud Next or in bulk in Data 360.
products:
  - Marketing
release: "264"
---
# Review Marketing Consent Data

You can review consent statuses on individual record pages in Marketing Cloud Next or in bulk in Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> or <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8005e72">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8005e72 ">To view consent data on record pages:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8005e72 ">
            <p>Marketing Cloud Manager </p>
            <p>OR</p>
            <p style="margin-bottom:0;">Marketing Cloud Admin permission set</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8005e72 ">To view consent data in <span>Data 360</span>:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8005e72 ">Marketing Cloud Admin permission set</td>

        </tr>
      </tbody>
    </table>

## Add and Review Consent Status on Individual Records

Consent data is tied to a contact point, such as an email address. The contact point is related to a Unified Individual based on your identity resolution ruleset. To review the current consent data associated with a Unified Individual, add the consent component to lead and contact page layouts.

## Review Consent Data in Data 360

Marketing admins can also review consent data from the default dataspace in Data 360 via Data Explorer. To review consent data stored via communication subscriptions, select the Communication Subscription Consent data model object. To review an audit log that tracks changes to consent records, select the Consent Audit Trail data lake object.

#### See Also

- [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&language=en_US)
- [Data Explorer](https://help.salesforce.com/s/articleView?id=data.c360_a_data_explorer.htm&language=en_US)