---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2dc89ecc16168d749ee5acfc9631b5a698a8364d5502eeb4c101b55f10609fb
title: Enable Auto-Progress to the Next Survey Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_auto_progress.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_auto_progress.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f158e7298d0d4012336f6515d9c6ecda72a164db7473e41bfe80de9de548bf1a
description: Help to speed participants through surveys by automatically sending them to the next page when they answer the last question on the current page.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Enable Auto-Progress to the Next Survey Page

Help to speed participants through surveys by automatically sending them to the next page when they answer the last question on the current page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15960e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15960e73 ">To turn on Auto-Progress:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15960e73 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Permissions to create surveys</a>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Survey Builder, go to the Branding tab.
2. Turn on Auto-Progress.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note Participants can't automatically progress to the next page when the page ends with a date, attachment, long text, matrix, multiple selection, ranking, short text, or slider question. In those instances, participants must click **Next** to advance to the next page.