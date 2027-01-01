---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61068233a7afc40c2529db291291b2e66c62dfdd4612b7866751fdfcfa7fa914
title: Differences Between Einstein Activity Capture Editions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/aac_standard_differences.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.aac_standard_differences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88de4e1c645af97892e94d4465fd338df1902ad28a0b3952ecacb5cbb0c5ec6d
description: Einstein Activity Capture Standard is available for users who don’t have Performance or Unlimited editions or a Sales Cloud Einstein, Inbox, Sales Engagement, or Revenue Intelligence license. Einstein Activity Capture has a few differences depending on which version you use.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Differences Between Einstein Activity Capture Editions

Einstein Activity Capture Standard is available for users who don’t have Performance or Unlimited editions or a Sales Cloud Einstein, Inbox, Sales Engagement, or Revenue Intelligence license. Einstein Activity Capture has a few differences depending on which version you use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Starting in Summer ’25, Activity 360 Reporting, Activity Metrics, and Activities Analytics Dashboard aren’t available unless previously set up. Additionally, data from these reporting tools that appear in other features, including Pipeline Inspection and Einstein Conversation Insights isn’t available unless configured before Summer ’25. If you’re already using Activity 360 Reporting, Activity Metrics, Activities Analytics Dashboard, or related data, you can continue to do so until these tools are retired. To explore email data added by Einstein Activity Capture after Summer ’25, make sure you [sync email as salesforce activity](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity.htm&language=en_US) and use Salesforce Activity reports. See [Considerations for Sync Email as Activity](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity_considerations.htm&type=5&language=en_US) and [Einstein Activity Capture Activity 360 Reporting, Activity Metrics, Activities Dashboard Upcoming Retirement](https://help.salesforce.com/s/articleView?id=004633781&type=1&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39620e147">Item</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39620e150">Einstein Activity Capture
            Standard</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39620e153">Einstein Activity Capture through Performance and Unlimited Editions or Sales
            Cloud Einstein, Inbox, Sales Engagement, or Revenue Intelligence</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d39620e147 ">Data retention</td>

          <td data-label="Einstein Activity Capture Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d39620e150 ">
            <p>If you have only Standard Einstein Activity Capture users, a maximum of 6 months
              of captured activity data is stored and shown on the activity timeline. The storage
              time can range from 3 to 6 months. To change the storage amount, contact Salesforce
              Customer Support. </p>
            <p style="margin-bottom:0;">For more details, see <a href="https://help.salesforce.com/s/articleView?id=sales.aac_data_retention.htm&amp;release=264.0.0&amp;type=5" title="Find out what data Einstein Activity Capture stores, how much is stored, and how long it’s retained.">Data Retention and Deletion</a>.</p>
          </td>

          <td data-label="Einstein Activity Capture through Performance and Unlimited Editions or Sales Cloud Einstein, Inbox, Sales Engagement, or Revenue Intelligence" class="slds-cell-wrap" style="vertical-align:top;" headers="d39620e153 ">
            <p>If you have at least one Einstein Activity Capture user, 24 months of captured
              activity data is stored and shown on the activity timeline.</p>
            <p>To change the storage amount, contact Salesforce Customer Support. You can store
              captured activity data for at least 3 months and up to 5 years.</p>
            <p style="margin-bottom:0;">The data retention policy applies to all Einstein Activity Capture users. For more
              details, see <a href="https://help.salesforce.com/s/articleView?id=sales.aac_data_retention.htm&amp;release=264.0.0&amp;type=5" title="Find out what data Einstein Activity Capture stores, how much is stored, and how long it’s retained.">Data Retention and Deletion</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d39620e147 ">Activities Analytics dashboard</td>

          <td data-label="Einstein Activity Capture Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d39620e150 ">
            <p>The Activities dashboard is available in read-only mode from the Activities
              Dashboard tab.</p>
            <p style="margin-bottom:0;">The amount of activity data that appears in the dashboard is 90
              days.</p>
          </td>

          <td data-label="Einstein Activity Capture through Performance and Unlimited Editions or Sales Cloud Einstein, Inbox, Sales Engagement, or Revenue Intelligence" class="slds-cell-wrap" style="vertical-align:top;" headers="d39620e153 ">
            <p>The Activities dashboard is available from the Analytics tab and Analytics
              Studio. To access the Activities dashboard, API access is required. If you use
              Professional Edition, purchase API access. For users with read-only access, the
              dashboard is available from the Activities Dashboard tab. The amount of activity data
              that appears in the dashboard is 180 days.</p>
            <p>For Inbox, full access to the dashboard
              is available to up to five Inbox users. </p>
            <p>For Sales Engagement, full access to
              the dashboard is available to up to three Sales Engagement users.</p>
            <p>For Sales
              Cloud Einstein, full access to the dashboard is available to all Sales Cloud
              Einstein users.</p>
            <p>For Revenue Intelligence, full access to the dashboard is
              available only to users with the Revenue Intelligence Admin permission
              set.</p>
            <p>For Performance and Unlimited editions, full access to the dashboard is
              available to up to three Sales Cloud Included users.</p>
            <p style="margin-bottom:0;">For more information
              about access to the dashboard, see <a href="https://help.salesforce.com/s/articleView?id=sales.aac_gives_users_access_to_activity_reports.htm&amp;release=264.0.0&amp;type=5" title="The Activities dashboard provides a summary of sales activities, including activities added manually and with Einstein Activity Capture. Make sure the dashboard is turned on, and then give users access to it.">Give Users Access to the Activities Analytics Dashboard</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d39620e147 ">Einstein Email Insights</td>

          <td data-label="Einstein Activity Capture Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d39620e150 ">If you have only Standard Einstein Activity Capture users, Einstein Email
            Insights isn’t on by default, and you can't create custom email insights.</td>

          <td data-label="Einstein Activity Capture through Performance and Unlimited Editions or Sales Cloud Einstein, Inbox, Sales Engagement, or Revenue Intelligence" class="slds-cell-wrap" style="vertical-align:top;" headers="d39620e153 ">If you have at least one Einstein Activity Capture user, Einstein Email Insights
            is on by default, and is available to all Einstein Activity Capture users. You can
            create custom email insights.</td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d39620e147 ">Recommended Connections</td>

          <td data-label="Einstein Activity Capture Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d39620e150 ">Standard Einstein Activity Capture users can’t see recommended connections even when there are paid Einstein Activity Capture users.</td>

          <td data-label="Einstein Activity Capture through Performance and Unlimited Editions or Sales Cloud Einstein, Inbox, Sales Engagement, or Revenue Intelligence" class="slds-cell-wrap" style="vertical-align:top;" headers="d39620e153 ">Einstein Activity Capture users can see recommended connections on contact and
            lead records.</td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d39620e147 ">Activity Metrics</td>

          <td data-label="Einstein Activity Capture Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d39620e150 ">If you have only Standard Einstein Activity Capture users, Activity Metrics isn’t
            available.</td>

          <td data-label="Einstein Activity Capture through Performance and Unlimited Editions or Sales Cloud Einstein, Inbox, Sales Engagement, or Revenue Intelligence" class="slds-cell-wrap" style="vertical-align:top;" headers="d39620e153 ">If you have at least one Einstein Activity Capture user, Activity Metrics is
            available to all Salesforce users.</td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d39620e147 ">Activity 360 reporting</td>

          <td data-label="Einstein Activity Capture Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d39620e150 ">If you have only Standard Einstein Activity Capture users, Activity 360 reporting
            isn’t available.</td>

          <td data-label="Einstein Activity Capture through Performance and Unlimited Editions or Sales Cloud Einstein, Inbox, Sales Engagement, or Revenue Intelligence" class="slds-cell-wrap" style="vertical-align:top;" headers="d39620e153 ">If you have at least one Einstein Activity Capture user, Activity 360 reports are
            available to all Salesforce users.</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Assign Einstein Activity Capture to Sales Users](https://help.salesforce.com/s/articleView?id=sales.aac_setup_assign_standard.htm&release=264.0.0&type=5 "An Einstein Activity Capture permission set includes all the required permissions for access. Assign a permission set to users then, during setup, add users with permission to an Einstein Activity Capture configuration.")
- [Set Up Einstein Activity Capture for Your Team](https://help.salesforce.com/s/articleView?id=sales.aac_setup_parent.htm&release=264.0.0&type=5 "Get your sales reps up and running with Einstein Activity Capture. Give users access to Einstein Activity Capture. Connect your company’s email and calendar application to Salesforce, and create a configuration that controls how data moves between applications. Define settings such as which data to exclude and how activities are shared. When you’re done configuring Einstein Activity Capture, your users have some setup to do, too.")