---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06553493d6a10edbb34632b0c4fc87db068ac5964004be917bfd5cf5b939aae0
title: Schedule a Gift Commitment in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_schedule_gift_commitments.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_schedule_gift_commitments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af86c36023865f589479ee5e77d7523c9f3a842070d163dc638cf8ab02be4f69
description: Schedule a recurring or custom payment of a gift commitment from a donor. The scheduling options change based on the schedule type that you select when you create the gift commitment.
products:
  - Education Cloud
release: "264"
---
# Schedule a Gift Commitment in Education

Schedule a recurring or custom payment of a gift commitment from a donor. The scheduling options change based on the schedule type that you select when you create the gift commitment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158651e36">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d158651e36 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d158651e36 ">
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158651e85">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158651e88">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158651e85 ">To schedule a gift commitment:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d158651e88 ">
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access permission
                set</a></p>
          </td>

        </tr>
      </tbody>
    </table>

1. From the App Launcher (![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/resources-product/images/fundraising/icon_applauncher.png)), find and select **Gift Commitments**.
2. Select the gift commitment that you want to schedule.
3. Click **Manage Gift Commitment Schedule**, or under Gift Commitment Setup, next to Manage Gift Commitment Schedules, click **Manage**.
    
    When you create and manage gift schedules on the Gift Commitment page, Fundraising automatically creates or updates the gift transactions.​ If you don’t use this page, you must manually create or update the transactions.
4. If the gift is a recurring donation, provide this information.
    1. Select a payment start date and optionally an end date.
    2. Select the transaction period, for example, Monthly.
        
        Don’t select a transaction period of Custom if this commitment has a recurring schedule type. Custom is only a valid transaction period for commitments, like pledges or one-time gifts, with a custom schedule type.
    3. If you selected Monthly as the transaction period, enter the day of the month to run the schedule.
        
        For example, enter 1 to run the schedule on the first day of the month, or enter 15 to run the schedule on the 15th day of the month.
    4. Enter the interval at which you want to run the schedule. For example, if the transaction period is monthly, enter 3 to run the schedule after every 3 months.
    5. Enter the recurring transaction amount.
    6. Select a payment method and enter any associated payment instrument information, such as Last 4 and expiration dates.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
        
        Note A payment method of ACH or credit card, and at least the Last 4 field populated, adds a payment instrument lookup to the schedule. This lookup creates a payment instrument record if none previously existed.
    7. If needed, select a campaign.
5. If the gift is a non-recurring donation, provide this information.
    
    You can add up to 30 non-recurring donations to the donor record, and the schedules can overlap. For example, the due date for one gift can be between the start and end dates of another scheduled gift.
    
    1. Click **Add Gift Commitment Schedule**, and select a start date, which is the transaction due date.
    2. Select a payment method.
    3. Enter the transaction amount.
    4. Select a payment method and enter any associated payment instrument information, like Last 4 and expiration dates.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
        
        Note A payment method of ACH or credit card, and at least the Last 4 field populated, adds a payment instrument lookup to the schedule. This lookup creates a payment instrument record if none previously existed.
    5. If needed, select a campaign.
    6. If you want to schedule another gift commitment, select **Add Gift Commitment Schedule**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
        
        Note Gift transactions are created for every schedule that you create or update when modifications are made to one or more standard or custom fields on a schedule. If you want to create a transaction for an existing schedule without changing any fields, work with your Salesforce admin to create a flow that calls the Manage Gift Commitment Schedule invocable action. Then, associate this flow with a new custom action on the associated gift commitment.
6. Save your changes.

SEE ALSO