---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a7acb8abcf34a7f42010795eb1a630996b480ba449e4942d3906c73dffeb7db
title: Manage, Share, and Track Email Fragments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_email_manage_fragments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_email_manage_fragments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5b30f646c79f7514b13f02dc3c7ab5791f5cce69336c4011fe487e53a0592b2
description: Fragments are reusable HTML content blocks that sales reps can insert into the body of an email template to customize email content. For example, a fragment can contain a preapproved product blurb, such as key benefits or usage instructions. Users with access to that fragment can insert it into emails, and you can track which fragments are included in each sent email.
products:
  - Life Sciences
release: "264"
---
# Manage, Share, and Track Email Fragments

Fragments are reusable HTML content blocks that sales reps can insert into the body of an email template to customize email content. For example, a fragment can contain a preapproved product blurb, such as key benefits or usage instructions. Users with access to that fragment can insert it into emails, and you can track which fragments are included in each sent email.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65917e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65917e68 ">To manage, share, and track fragments and run email fragment jobs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65917e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

When you upload an email template ZIP file that contains a Fragments folder, Life Science Email Template Fragments records are created automatically. You can also create or update Life Science Email Template Fragments records manually or by using Data Loader.

To create a fragment manually, upload the fragment’s HTML file and associate its related Content Document record with the Life Science Email Template Fragment record. In the fragment’s HTML file, include:

- Record names that match the file names in the email template ZIP file, excluding the file extensions. Record names are case-sensitive and must be fewer than 80 characters.
- Descriptions to show to sales reps when they select fragments.

After you create or update fragments, there are two ways to share fragments so that sales reps can access them when they send emails.

## Share Fragments for One Template

Update fragment sharing for one template from the template's details.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Email**, and then select **Email Templates**.
3. Open a template.
4. To share the fragments for the template, select **Update Fragments Sharing**.

## Share Fragments for All Templates

Run or schedule an email fragment job to recalculate sharing rules for fragments across all email templates.

Run the job manually, or schedule it to run later or at a regular interval. For example, to make sure that new sales reps have access to the right fragments, schedule an email fragment job that runs daily.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Email**, and then select **Email Fragment Jobs**.
3. [Run or schedule](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_run_batch_job.htm&release=264.0.0&type=5 "Automate the processing of large record volumes by running Apex batch jobs from the Admin Console.") the email fragment batch job.
    
    The table shows the status of the email fragment jobs and who initiated them.

## Track Fragment Usage

Track which fragments your sales reps include in sent emails. A Life Science Email Fragment record is created for each fragment, capturing the exact content and version at send time. Later edits to a fragment don't affect existing tracking records.

Use fragment tracking to maintain an accurate history of what your sales reps communicated to each recipient. You can reconstruct exactly what was sent even if fragments are updated later.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Before you enable this setting, consider your Salesforce org's data storage capacity. Tracking creates a record for each fragment in each sent email.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Email**, and then select **Email Settings**.
3. Under Tracking Settings, select **Track email fragment usage**.
4. Save your changes.
5. To sync fragment tracking records for offline access, [set up an object metadata cache configuration](https://help.salesforce.com/s/articleView?id=ind.lsc_email_dbschema_metadata.htm&release=264.0.0&type=5 "Set up object metadata cache configurations for the supported Life Sciences email objects. Generate a metadata cache to package the object schema configuration that the Life Sciences Cloud mobile app uses for online and offline access. This configuration defines how the mobile app fetches and stores the necessary metadata when a network connection is unavailable.") for the Life Science Email Fragment object.
    
    In the SOQL Filter Condition field, include this filter.
    
    `CreatedDate = TOMORROW`

To analyze fragment usage data in Data 360, use the Email Message and Email Message Fragment data model objects in the Life Sciences Data Kit. See [Deploy Life Sciences Data Kit](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_deploy_data_kit.htm&release=264.0.0&type=5 "Deploy Life Sciences Data Kit to access data streams, data lake objects, and data transforms built specifically for Life Sciences use cases.").

#### See Also

- [Data Loader Guide](https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/data_loader_intro.htm)