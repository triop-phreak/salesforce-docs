---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42ca7501795522b6a8cea46c8c1942c347a185849a71b3205505fdf6c2527a32
title: Disable Activity Throttling for Form Handler Submissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_forms_disable_throttling.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_forms_disable_throttling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54c3c7f85386d30055bf652d70a2e25f97492dc60b16f8762fecec8fc37bbf9a
description: Although Account Engagement captures submitted data for each submission, visitor activities and autoresponder emails are throttled to prevent rapid submissions from spawning duplicate activities and emails. For example, if prospects submit a form handler again to correct their name, you don’t want them to receive the autoresponder email again. If you want to allow multiple activities and autoresponder emails, disable this behavior on a per-form-handler basis.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Disable Activity Throttling for Form Handler Submissions

Although Account Engagement captures submitted data for each submission, visitor activities and autoresponder emails are throttled to prevent rapid submissions from spawning duplicate activities and emails. For example, if prospects submit a form handler again to correct their name, you don’t want them to receive the autoresponder email again. If you want to allow multiple activities and autoresponder emails, disable this behavior on a per-form-handler basis.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52399e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52399e59 ">To edit a form handler:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52399e59 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

When editing a form handler, select **Disable Visitor Activity throttling and send autoresponder emails after every submission**.