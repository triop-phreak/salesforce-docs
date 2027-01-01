---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5bce1d3c2bac1f948f811ecbc84aff4d40e2faa8c391430205a6fc9390501a9
title: Protect Forms with reCAPTCHA
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_content_form_lp_recaptcha.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_content_form_lp_recaptcha.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a16f4197bd2ca4ad3928a3e3404b70ad6c467c63d9049f7635a5bf11657b7245
description: Protect your marketing landing pages with forms from bots, fraudulent activities, spam, and abuse with Google reCAPTCHA. The Google reCAPTCHA v2 integration evaluates visitors' reputations and shows a reCAPTCHA to suspicious actors. It's available only for marketing landing pages with forms, and it doesn’t apply to LWR sites or other sites built from templates.
products:
  - Marketing
release: "264"
---
# Protect Forms with reCAPTCHA

Protect your marketing landing pages with forms from bots, fraudulent activities, spam, and abuse with Google reCAPTCHA. The Google reCAPTCHA v2 integration evaluates visitors' reputations and shows a reCAPTCHA to suspicious actors. It's available only for marketing landing pages with forms, and it doesn’t apply to LWR sites or other sites built from templates.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5365e47">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5365e47 ">To create and publish a form that uses data source fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5365e47 ">Modify All Data for the data source object, the object fields on the form, and
              the record type selected for the data source object</td>

          </tr>
        </tbody>
      </table>

1. If you haven’t already, get a site key and secret key from Google.
    1. Go to [https://cloud.google.com/security/products/recaptcha](https://cloud.google.com/security/products/recaptcha).
    2. Click **v3 Admin Console**.
    3. Enter a label for your landing page site.
    4. Select **Challenge (v2)**, and then select **Invisible reCAPTCHA badge**.
    5. Under Domains, click the plus icon, and add the domain of your published landing page site.
        
        If you change the My Domain details for your org, reCAPTCHA breaks on existing published sites. To fix this, add the new domain to the Google admin console. You can have more than one domain associated with a site key and secret key pair.
    6. Accept the terms, and click **Submit**.
    7. Copy the site key and secret key.
2. In Salesforce Setup, in the Quick Find box, enter All Sites, and then select **All Sites** under Digital Experiences.
3. Next to Marketing Landing Pages, select **Builder** from the Action column.
4. Click **Settings**, and then select **Integrations**.
5. Find the Google reCAPTCHA v2 integration, click **Add to Site**, and enable it.
    
    When you enable the Google reCAPTCHA v2 integration, it’s added to all marketing landing pages that contain forms.
6. Enter your site key and secret key.
7. Save your work.

Publish your Marketing Landing Pages site to see reCAPTCHA in action.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note Google reCAPTCHA functionality is provided by Google LLC. reCAPTCHA is a Non-SFDC Application and is subject to the [Google APIs Terms of Service](https://developers.google.com/terms/) and [Google Terms of Use](https://policies.google.com/terms).

reCAPTCHA is available only in Marketing Cloud Next editions. It isn’t available in Salesforce Foundations, Starter, or Pro Suite.

For information about how Google uses data about your websites and customers, see [Google’s Privacy Policy](https://policies.google.com/technologies/partner-sites). Google also provides [advice for safeguarding your data](https://support.google.com/analytics/answer/6004245).