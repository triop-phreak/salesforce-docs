---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22dd3082d722d5b363cd383bd43aaa989c2c7b211558136488bd3adc08ef4ef5
title: Enable Fundraising in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_enable_fundraising.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_enable_fundraising.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9373ac35061352b8b149b93d9e064d928c21f4660aa78a42536a2fb47f12e38f
description: To use Fundraising in your org, turn on Fundraising.
products:
  - Education Cloud
release: "264"
---
# Enable Fundraising in Education

To use Fundraising in your org, turn on Fundraising.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26574e43">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d26574e43 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d26574e43 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
                and <strong>Developer</strong> Editions with Education Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d26574e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26574e92 ">To turn on Fundraising:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26574e92 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access permission set</a></p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Try out Fundraising in a sandbox before turning it on in your Salesforce org. After you turn on Fundraising, you can't turn it off.

1. From Setup, in the Quick Find box, enter Fundraising, and then select **Fundraising Settings**.
2. Turn on Fundraising.

## Configure Fundraising Settings in Education

After you turn on Fundraising, configure general Fundraising settings for extension day and transaction counts, gift entry, and donor matching.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d26574e196">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26574e196 ">To configure Fundraising settings:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26574e196 ">
                <p>Customize Application</p>
                <p>AND</p>
                <p>Modify All Data</p>
                <p>AND</p>
                <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access permission set</a></p>
              </td>

            </tr>
          </tbody>
        </table>

1. In Setup, search for Fundraising, and select **Fundraising Settings**.
2. In Installment Extension Day Count, enter how many days before or after a due date Fundraising marks an unpaid gift commitment transaction as a new installment.
    
    An unpaid transaction within this grace period is considered a gift transaction.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_important.png)
    
    Important We don't recommend setting this count to zero because it shrinks the transaction-to-installment matching window down to only one exact date. An exact date matching window can incorrectly set unpaid gifts as lapsed.
3. In Lapsed Unpaid Transaction Count, specify the number of sequentially unpaid installments that changes the gift commitment status to Lapsed.
    
    If you set the Unpaid Transaction Count to zero, then the status doesn't update.
4. In Failing Transaction Count, specify the number of sequentially failed installments that changes the gift commitment status to Failing.
    
    If you set the Failing Transaction Count to zero, then the status doesn't update.
5. To autocreate the next transaction in a recurring schedule, select **Create Recurring Schedule Transaction**.
    
    If you decline to turn on this setting, always manually create the next transaction in recurring schedules.
6. To close a recurring commitment when it has no ongoing or future schedule and no unpaid transactions, select **Auto Close Recurring Commitment**.
    
    The gift commitment auto-closes when the start date and end date on the schedule has passed.
7. To use enhanced concurrent gift commitment processing, turn on **NextGen Commitment Processing**. For more information, see [Schedule a Gift Commitment Batch Processing Job in Nonprofit](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_schedule_gift_commitment_processing_batch_jobs.htm&release=264.0.0&type=5 "Enter large volumes of gift commitments at one time to improve efficiency and data accuracy. Run batch jobs with a flow to update commitment records based on transactions, schedules, and other parameters.").
8. To set a field to use as the external ID for donor lookup during gift entry, select the custom field from the External ID picklist.
    
    By default, Fundraising uses the donor name for the lookup. When a unique external ID matches an existing Account record, donor lookup uses the external ID and donor name.
9. To turn on donor matching for the Business Process API, in the Donor Matching Method list, select **Duplicate Management Rules**.
10. Save your changes.
11. For a flexible table format for gift entry, in Setup, search for Fundraising, select **Gift Entry**, and turn on **Gift Entry Grid**.