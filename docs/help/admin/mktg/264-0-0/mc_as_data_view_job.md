---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12f3afc9b81b6b15bc1522c84efae2c8cea175a41bbe69e9eb6185dc309ee7a9
title: "Data View: Job"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_data_view_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_data_view_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29f52a5232477c65b83b5efd148ddd164ae47be7807b35f761268c386c437220
description: To view email send job data, query the _Job data view in Automation Studio.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Data View: Job

To view email send job data, query the \_Job data view in Automation Studio.

Dates and times are stored in Central Standard Time. Daylight Savings Time isn’t observed. To view time-related data in your time zone, set time zone user preferences.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note When profile attributes are created in Enterprise 2.0 accounts, new columns are added to the \_EnterpriseAttribute table. Data view queries in Enterprise 2.0 accounts can return results from profile attribute columns in addition to the columns listed here.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note The Job data view provides results for all email send jobs in your current business unit. The data view doesn’t categorize the results by send method.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note The EmailSubject field allows up to 200 characters, but subject lines may be cut off between 30 to 60 characters on different devices and browsers. Preview on multiple devices for best readability.

JobID is an indexed field.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:32.80757097791798%">
          <col style="width:32.80757097791798%">
          <col style="width:14.195583596214512%">
          <col style="width:10.094637223974763%">
          <col style="width:10.094637223974763%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42691e63">Name </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42691e66">Description </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42691e69">DataType </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42691e72">Data Extension Data Type </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42691e75">Nullable </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">JobID </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">The job ID number for the email send </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">int </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Number </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">EmailID </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">The email ID for the job </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">int </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Number </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">AccountID </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">The ID number for the account that performed the job </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">int </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Number </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">AccountUserID </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">The ID number for the account user that performed the job </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">int </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Number </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">FromName </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">
              <p>The from name in the email send </p>
              <p style="margin-bottom:0;">When you use a Dynamic Sender Profile, the
                FromName is the personalization string, such as
                <kbd>%%FromName%%</kbd> set in the profile. It’s not the actual name
                that appears when the email is sent.
              </p>
            </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">nvarchar(130) </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Text </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">FromEmail </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">
              <p>The from email address in the email send </p>
              <p style="margin-bottom:0;">When you use a Dynamic Sender
                Profile, this field shows the fallback email address that is configured in the
                sender profile. It’s not the specific address used when the email is
                sent.</p>
            </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">varchar(100) </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Email </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">SchedTime </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">The time the job was scheduled </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">smalldatetime </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Date </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">PickupTime </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">The time Marketing Cloud Engagement started the job </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">smalldatetime </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Date </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">DeliveredTime </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">
              <p>The time the email was delivered </p>
              <p style="margin-bottom:0;">For any triggered send this field shows
                <code>NULL</code>. Because these sends are processed over an extended
                period, there isn't a single delivery time for all subscribers.
              </p>
            </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">smalldatetime </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Date </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">EventID </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">The ID for the job event </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">varchar(50) </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Text </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">IsMultipart </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">Whether the job was sent as multipart MIME or not </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">bit </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Boolean </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">JobType </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">The type of job </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">varchar(50) </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Text </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">JobStatus </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">The status of the job </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">varchar(50) </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Text </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">ModifiedBy </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">If modified, the user who modified the job </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">int </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Number </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">ModifiedDate </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">The date the job was modified </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">datetime </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Date </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">EmailName </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">The name of the email sent by the job </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">char(100) </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Text </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">EmailSubject </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">The subject of the email send </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">nchar(200) </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Text </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">IsWrapped </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">Whether the links in the email were wrapped for tracking </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">bit </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Boolean </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">TestEmailAddr </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">The test email address used in the job </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">varchar(128) </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Email </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">Category </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">The job category </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 "> varchar(100) </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Text </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">BccEmail </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">Any email address send in the BCC field </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">varchar(100) </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Email </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">OriginalSchedTime </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">The original scheduled time for the job </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">smalldatetime </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Date </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">CreatedDate </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">The date the job was created </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">smalldatetime </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Date </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">CharacterSet </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">The character set used in the job </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">varchar(30) </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Text </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">IPAddress </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">This value is always null.</td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">varchar(50) </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Text </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">SalesForceTotalSubscriberCount </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">The total number of Salesforce subscribers included in the job </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">int </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Number </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">SalesForceErrorSubscriberCount </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">The total number of Salesforce subscribers included in the job
              that received errors </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">int </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Number </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">SendType </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">The type of send used in the job </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">varchar(128) </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Text </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">DynamicEmailSubject </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">The dynamic email subject included in the job </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">ntext </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Text </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">SuppressTracking </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">If tracking information for this job was suppressed </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">bit </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Boolean </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">SendClassificationType </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">The send classification type for the job </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">nvarchar(32) </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Text </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">SendClassification </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">The send classification for the job </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">nvarchar(36) </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Text </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">ResolveLinksWithCurrentData </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">If the job resolved links with current data </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">bit </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Boolean </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">EmailSendDefinition </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">The email send definition used in the job </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">nvarchar(36) </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Text </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">DeduplicateByEmail </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">Whether the email addresses in the job are used to deduplicate
              subscribers </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">bit </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Boolean </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">TriggererSendDefinitionObjectID </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">The object ID for the triggered send definition </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">uniqueidentifier </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">null</td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e63 ">TriggeredSendCustomerKey </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e66 ">The customer key for the triggered send </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e69 ">varchar(36) </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e72 ">Text </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d42691e75 ">X </td>

          </tr>
        </tbody>
      </table>