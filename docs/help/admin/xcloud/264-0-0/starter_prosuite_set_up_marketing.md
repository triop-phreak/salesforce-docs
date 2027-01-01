---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7aca727e1a29db770d1d06e523498c83b18b9205a571a5dc974a6085dadcb818
title: Set Up Marketing in Starter and Pro Suite
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/starter_prosuite_set_up_marketing.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_set_up_marketing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e235fd12d9a8782d26216f98a65c3398d49f82555069926a0a4bb0d3fa0c181
description: Before you can start working with campaigns and send emails in Starter and Pro Suite, turn on Marketing. Then, complete the required setup tasks to comply with email privacy regulations and give users access to the Marketing app.
products:
  - Cross Cloud
release: "264"
---
# Set Up Marketing in Starter and Pro Suite

Before you can start working with campaigns and send emails in Starter and Pro Suite, turn on Marketing. Then, complete the required setup tasks to comply with email privacy regulations and give users access to the Marketing app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong> and <strong>Pro Suite</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4312e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4312e66 ">To manage settings in Salesforce Setup, create communication subscriptions, and
              create a consent import:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4312e66 ">
              <p>View Setup and Configuration </p>
              <p>AND</p>
              <p>Marketing Manager permission set
              </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Other permissions. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_user_permissions.htm&amp;release=264.0.0&amp;type=5" title="Take the guesswork out of user management with standard permission set groups in Salesforce Suites. Learn what permissions are granted automatically to users with the System Administrator profile so you can handle setup tasks with confidence.">User Permissions in Salesforce Suites</a></p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/images/icon_note.png)

Note When you add an org-wide email address in Advanced Setup, the email address is reformatted with a Salesforce domain before it's used in the From field in email campaigns. For example, an org-wide email address name@example.com can appear as name\_at\_example.com@400.mx.salesforce.com in the From field of campaigns. The Salesforce domain can vary, and reformatting helps improve email deliverability.

## Turn On Marketing

Orgs created starting October 29, 2026, automatically include the Marketing app. If you created your org before this date, turn on the Marketing app.

1. From Advanced Setup, in the Quick Find box, enter Marketing, and select **Marketing Features**.
2. From the Setup Marketing Features page, select **Turn On**.
    
    ![Setup Marketing Features page, which includes the Turn On button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/easy/images/starter_marketing_setupmarketingfeatures.png)
    
    It can take up to 1 hour for the Marketing app to be available.

## Configure Marketing Email and Consent Settings

Define an org-wide email address and add the Privacy Consent Status component to the contact and lead pages.

1. From Quick Settings, enter your physical business address.
    
    This address populates the required Physical Address merge field in each promotional email.
    
    1. Select **Business Details** and enter your address.
    2. Save your changes.
2. (Optional) Authenticate a sending domain.
    
    We strongly recommend authenticating your sending domain. Authentication verifies that your emails come from your organization and not from Salesforce, builds your sender reputation, and improves deliverability. Before you begin, make sure that you have administrative access to your DNS provider or domain registrar. Coordinate with your IT or network team to make DNS changes. DNS updates can take up to 48 hours to propagate.
    
    1. From Setup, in the Quick Find box, enter Authenticated Domains, and then select **Authenticated Domains**.
    2. Click **Add Domain**, and then click **Continue**.
    3. Enter your sending domain, such as marketing.example.com, and then click **Submit**.
    4. Copy the generated CNAME and DKIM records into your DNS console.
    5. After you add all the records, click **Verify Domain**.
    
    After Salesforce verifies your domain, the status changes to Active and the domain is ready for use.
3. From Advanced Setup, add at least 1 email address in org-wide email address settings.
    
    If you use an address from your authenticated sending domain, that address appears in the From field of your email campaigns. Otherwise, Salesforce rewrites each address with a Salesforce domain, and the rewritten address appears in the From field.
    
    1. In the Quick Find box, enter Addresses, and then select **Organization-Wide Email Addresses**.
    2. Complete the Display name, Email Address, Purpose, and Profiles fields. To use your authenticated sending domain, enter an email address from that domain.
    3. Tell each email address owner to check their inbox for a verification email.
4. Add the consent component to the lead and contact page layouts.
    1. In the Quick Find box, enter Manager, and then select **Object Manager**.
    2. Select **Contact**, and then click **Lightning Record Pages**.
    3. Edit the page by dragging the Privacy Consent Status component to a section on the page.
    4. Repeat steps 4b to 4c for the Lead object.
5. (Optional) Create communication subscriptions to categorize consent data by marketing content type, such as product updates.
    
    Starter and Pro Suite come with a default communication subscription so that you can get started quickly. See [Create a Communication Subscription.](https://help.salesforce.com/articleView?id=mktg.mktg_consent_comm_sub_create.htm&type=5&language=en_US)
6. From the Consent tab in the Marketing app, import consent data for your leads and contacts.
    
    Only contacts who opted in to marketing messages can receive promotional emails. See [Import Consent Data.](https://help.salesforce.com/articleView?id=mktg.mktg_consent_import_create.htm&type=5&language=en_US)
7. (Optional) Turn on Einstein Send Time Optimization (STO).
    
    Einstein STO uses engagement data to predict optimal times when your subscribers are likely to engage with your emails.
    
    1. In the Quick Find box, enter Optimization, and then select **Einstein Send Time Optimization**.
    2. Click **Activate.**

## Provide Your Team Access to Marketing Features

Assign the General Users permission set group to users and share Marketing folders.

1. Assign one of the standard permission set groups to give users access to the Marketing app.
    
    If you're in Starter, all users assigned permissions from the Quick Settings menu automatically get the General Users permission set group.
    
    1. From Quick Settings, select **Users**.
    2. Assign the General Users permission set group to users to grant access to all features and functionality or the Marketing User permission set group to grant access to only marketing features and functionality.
2. Share engagement dashboard folders with users.
    1. From the Analytics tab in the Marketing app, select **Browse**, then **Folders**.
    2. For each folder or dashboard, click ![action menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/easy/images/action_menu_button.png) and select **Share**.
    3. Search for users and apply the correct role.
    4. Save your changes.

#### See Also

- [Marketing Considerations for Salesforce Small Business Suites](https://help.salesforce.com/s/articleView?id=xcloud.starter_marketing_considerations.htm&release=264.0.0&type=5 "The marketing tools and objects that you use in Salesforce Small Business Suites have some nuances to understand.")