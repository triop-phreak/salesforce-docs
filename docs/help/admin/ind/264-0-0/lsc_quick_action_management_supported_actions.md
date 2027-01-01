---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37854a832b71f7b036a5b266e203d5e78799f7c516ea6e5fe8bd48fb03fbb09f
title: Supported Actions on Mobile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_quick_action_management_supported_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management_supported_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fda01dbb1ecfb5ee149c2589422b3bf197d53f93fb996c3ab139accba88eeea
description: When planning your configuration, use this list of supported actions to learn which actions appear in each area of the Life Sciences Cloud mobile app.
products:
  - Life Sciences
release: "264"
---
# Supported Actions on Mobile

When planning your configuration, use this list of supported actions to learn which actions appear in each area of the Life Sciences Cloud mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

The Life Sciences Cloud mobile app supports these actions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Delete is the only Salesforce platform standard action that the Life Sciences Cloud mobile app shows in a record-page actions menu. Other platform standard actions, such as Accept, Change Owner, and Close Case, don't appear even when you configure them on the page layout or Lightning record page.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d130034e69">Location</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d130034e72">Supported Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d130034e69 ">Account Record Page</td>

            <td data-label="Supported Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d130034e72 ">
              <ul>
                <li>Activity Plan Adjustment Request</li>

                <li>Create Medical Insight (requires turning on InsightCaptureFromAccount in
                  Insight Settings)</li>

                <li>Delete</li>

                <li>Email</li>

                <li>Inquiry</li>

                <li>Intelligent Content</li>

                <li>Last Visit</li>

                <li>New Visit</li>

                <li>Next Best Customer</li>

                <li>Schedule Next Visit</li>

                <li>Survey</li>

                <li>View Consent</li>

                <li>View Online</li>

                <li>View Profile</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d130034e69 ">Home Page</td>

            <td data-label="Supported Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d130034e72 ">
              <ul>
                <li>New Visit</li>

                <li>Inquiry</li>

                <li>Share Content</li>

                <li>Email</li>

                <li>Create Medical Insight (requires turning on InsightCaptureFromAccount in
                  Insight Settings)</li>

                <li>Custom Actions: URL, App, Utterance</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d130034e69 ">Visit Engagement</td>

            <td data-label="Supported Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d130034e72 ">
              <ul>
                <li>Capture Insight</li>

                <li>Custom Actions: URL, App, Utterance</li>

                <li>Email</li>

                <li>Inquiry. Create this object manually because it isn't available by
                  default.</li>

                <li>Last Visit</li>

                <li>Next Best Customer</li>

                <li>Report Compliance Activity</li>

                <li>Schedule Next Visit</li>

                <li>Survey</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>