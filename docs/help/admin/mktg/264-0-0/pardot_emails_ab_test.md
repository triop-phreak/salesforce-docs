---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3e8ea92212f0f05be410b920702e52aa60c9c6e4930f2ac121c623f2ea03ea5
title: Enable A/B Testing for an Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_emails_ab_test.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_emails_ab_test.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9bfe35d83c21a047bfcee1cad799a0c7ff86433d15c73e5ff6b9b69094b1564
description: You can enable A/B testing for any Account Engagement classic email. After A/B testing is enabled, you can switch between the two versions to edit your content. A/B testing begins only after you schedule or send your email.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Enable A/B Testing for an Email

You can enable A/B testing for any Account Engagement classic email. After A/B testing is enabled, you can switch between the two versions to edit your content. A/B testing begins only after you schedule or send your email.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68684e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68684e59 ">To enable A/B testing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68684e59 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_important.png)

Important We recommend that you test only one variable at a time. When you have more than one difference between the two versions, it’s difficult to determine what made the winner effective.

1. Open a draft email.
2. On the Building tab, click **Basic Info**.
3. Select **Enable A/B Testing**.
4. Use the A and B tabs to switch between the two versions of your email and make changes.
    
    If you’re testing two subject lines or different reply-to addresses, keep the content of the two versions the same and move to the Sending tab.
5. On the Sending tab, configure your send settings.
    1. Select your recipient and suppression lists.
    2. Select a sender and a custom reply-to address for each version.
    3. Enter a subject line for each version.
    4. Set a duration for your A/B test, select engagement criteria, and choose the percentage of your audience that you want to test.
    5. Add completion actions for your email. Completion actions apply to version A, version B, and the winning version of the email.
    6. Schedule your test, or click **Send Now** to begin the test immediately. The winning email is sent when the test period ends.

After you schedule or send an A/B test email, it appears on the A/B Tests tab.