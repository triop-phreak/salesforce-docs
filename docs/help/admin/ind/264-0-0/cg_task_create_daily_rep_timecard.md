---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 069c6143bb5c5f75a3a78dcc75e9c3f73fa874ddecfd758901aa69652d11cde0
title: Create a Daily Report by Using Time Cards (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_create_daily_rep_timecard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_create_daily_rep_timecard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe3911bcd15e3f84329887ae9668de892f1a30def3102768d61c113433fae755
description: Use time cards in the Consumer Goods Cloud offline mobile app to capture the time that you take to perform your daily activities. Make better decisions, maximize your productivity, and plan your time better.
products:
  - Consumer Goods
release: "264"
---
# Create a Daily Report by Using Time Cards (Enhanced Model)

Use time cards in the Consumer Goods Cloud offline mobile app to capture the time that you take to perform your daily activities. Make better decisions, maximize your productivity, and plan your time better.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled. This feature is available only with the Consumer Goods Cloud Enhanced Model.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30946e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30946e64 ">To create daily reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30946e64 ">Consumer Goods Cloud Sales User</td>

          </tr>
        </tbody>
      </table>

1. From the Advanced User Cockpit, tap ![More Options icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/consumer_goods_retail_user/images/cg_options_icon.png), and then tap **Time Card**.
2. Tap ![Add icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/consumer_goods_retail_user/images/cg_retail_plus_icon.png)
3. Select the date for which you want to create a time card entry.
4. Select the type of daily report.
5. Tap ![Save icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/consumer_goods_retail_user/images/cg_basicadv_yes_icon.png).
6. Provide these details.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30946e150">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30946e153">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30946e150 ">Identification</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30946e153 ">
                  <p> Shows the report type. You can select the date for which you want to
                    create the time card entry, and the time at which you start and end work.
                  </p>
                  <p style="margin-bottom:0;">Based on the time that's entered for the Time From/Thru field, the total
                    working duration is calculated and shown in the Total Working Time
                    field.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30946e150 ">Status</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30946e153 ">Shows the status and the owner of the time card. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30946e150 ">Activities</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30946e153 ">Time card activities against which you can log your work duration. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30946e150 ">Total Activity Duration</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30946e153 ">Total working hours logged against the time card activities.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30946e150 ">Total Working Time</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30946e153 "> Total working duration entered in the Time From/Thru field. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d30946e150 ">Comment</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30946e153 ">Comments for the time card.</td>

              </tr>
            </tbody>
          </table>
7. If you want to see the duration logged against all your activities for the daily report and sync the daily report information with the calendar, tap **Update**. This image shows various time card entries and the option to update an entry before submitting for supervisor’s review.
    
    ![Update Time Card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/consumer_goods_retail_user/images/cg_update_timecard.png)
8. To save the time card, tap **Approve**.

You can edit or delete unapproved time cards that you created. But you can only edit the comments for an approved time card.