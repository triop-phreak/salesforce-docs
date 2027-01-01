---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b548f6d501d7a21e7ebbb82ca5c9213e87c6f87a98387ce5904b353ce0cfd3a
title: Import Consent Data to Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_consent_import_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_import_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a54184979f6aa4b817f5872e15554f1e43a22dcf587675d3678a4b067865f0d7
description: If you collect consent data outside of Marketing Cloud Next, import it as a CSV. Each import corresponds to a single marketing channel, communication subscription, and consent status.
products:
  - Marketing
release: "264"
---
# Import Consent Data to Marketing Cloud Next

If you collect consent data outside of Marketing Cloud Next, import it as a CSV. Each import corresponds to a single marketing channel, communication subscription, and consent status.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55123e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55123e55 ">To create a consent import:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55123e55 ">
              <p>Marketing Cloud Admin </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Marketing Cloud Manager permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you import consent data, make sure that each person's contact points, such as email and phone number, already exist in Marketing Cloud Next. A consent import adds and updates consent information for existing contact points, but it doesn't create new leads or contacts or update other fields.

1. From the Consent page, select **Consent Imports**, and then click **Import**.
2. Select a channel and a communication subscription.
3. For SMS consent imports, enter the Sender Code that you plan to use with the subscription. For RCS consent imports, select the RCS agent.
4. Select a consent status to apply to all of the items in your import, and then click **Next**.
5. Upload your CSV, and then click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)
    
    Note For each contact point, make sure that the consent date in the CSV file is later than the existing consent date. The importer ignores all incoming consent dates that occur before the existing consent dates.
6. On the preview step, review the sample fields from your file.
7. To complete your import, click **Import**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_example.png)

Example Lyn wants to import a list of consent data for the communication subscription Product Updates. She has data for both SMS and email. To import all of her consent data, Lyn creates four import files:

- One for people who opted into emails
- One for people who opted out of emails
- One for people who opted into SMS messages
- One for people who opted out of SMS messages

After the import completes, we send a notification email to the user who imported the file. It can still take some additional time to sync updated consent statuses to Data 360.

#### See Also

- [Formatting Marketing Consent Import Files](https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_import_format.htm&release=264.0.0&type=5 "Before you import consent data into Marketing Cloud Next, make sure that your import file is saved as a CSV and that the columns and values are formatted correctly.")