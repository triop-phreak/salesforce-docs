---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19d456d08f121eaf8bc5dd30beeea1702423b35f95f2bc5899636a81c77558ab
title: Create a Gift Entry in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_create_a_gift_entry_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_create_a_gift_entry_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfa885dd816cd9618c1f75123cfb0ec559791548b30721972465d7de57773d2b
description: There are two methods of performing gift entry. The method that comes built in Fundraising is the Gift Entry window. In this window, you can quickly and easily create a gift with a gift transaction or a gift commitment. The gift can also include soft credits or multiple designations. The second method is to use the Gift Entry Grid. This method enables the lightning-fast entry of gifts in a table by keying across the cells to enter the gift information. You can enter all aspects of the gift in the grid, including the recurring gift commitment, outreach source code, campaign, designations, and soft credits.
products:
  - Education Cloud
release: "264"
---
# Create a Gift Entry in Education

There are two methods of performing gift entry. The method that comes built in Fundraising is the Gift Entry window. In this window, you can quickly and easily create a gift with a gift transaction or a gift commitment. The gift can also include soft credits or multiple designations. The second method is to use the Gift Entry Grid. This method enables the lightning-fast entry of gifts in a table by keying across the cells to enter the gift information. You can enter all aspects of the gift in the grid, including the recurring gift commitment, outreach source code, campaign, designations, and soft credits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63331e41">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d63331e41 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d63331e41 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
                and <strong>Developer</strong> Editions with Education Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63331e90">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63331e93">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63331e90 ">To create a gift entry:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d63331e93 ">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified
                  Education Cloud Full Access permission set</a></p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that:

- An active org-wide [Gift Default designation](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_manage_designations.htm&release=264.0.0&type=5 "A gift designation is a fund that represents a specific purpose for a gift, such as an earthquake relocation fund and a fund for after-school care in an underserved community. Quickly allocate incoming donations to specific funds with gift designations.") record exists.
- Person accounts are enabled in your org.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note Person accounts weren’t built to work with Nonprofit Success Pack and therefore, are not supported for use with NPSP. If Person Accounts aren’t already enabled in your org, don't turn them on. After you turn on Person Accounts in your organization, you can't turn off the feature. See NPSP and Person Accounts in [NPSP FAQ](https://help.salesforce.com/s/articleView?id=sfdo.npsp_faq.htm&language=en_US).
- Any gift designations, campaign, and outreach source code records that you want to relate to a gift entry are created.
- If you're entering new gift commitments in the Gift Entry window, make sure that you have Create access to the Contact Profile object. You need this access because if you add a new recurring gift, Fundraising updates the RecurringDonorType on the donor's Contact Profile. If there isn't a contact profile for the donor, Fundraising creates one.
- To use custom fields in gift entry, don't mark them as required in the field properties.
- If you don’t see the Gift Entry Grid in Fundraising, ask your Salesforce admin to turn it on in Setup, under Gift Entry.
- To create households for new person account donors during entry in the Gift Entry Grid, ask your Salesforce admin to turn on these features: in Setup, under Household Automation and Household Naming Settings:
    1. In Setup, under Household Automation, turn on Automatic Household Creation.
    2. In Setup, under Household Naming Settings, turn on Automatic Household Naming.
    3. In Setup, under Household Naming Settings create an active household naming template.

## Create Gifts with the Gift Entry Grid

Rapidly and accurately create a single gift entry, or multiple gifts for a batch, by using the tabular entry process of Gift Entry Grid. You can add up to 200 rows for gifts and their related records.

Gift Entry Grid supports custom fields that are mapped to the Gift Transaction, Account, Gift Commitment, and Gift Commitment Schedule objects. Custom fields mapped to Gift Transaction appear as columns in the grid. Custom fields that are mapped to the Account object appear inside the Add or Edit Donor Details window. Custom fields that are mapped to Gift Commitment or Gift Commitment Schedule appear in the Gift Commitment window. To open the Gift Commitment window from the Gift Entry Grid, click ![Expand All icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/resources-product/images/fundraising/icon_expand_all.png) to the right of the Gift Commitment field. To avoid cache errors, always use the Gift Entry Grid in the console view.

1. From the Fundraising Operations app, go to a gift batch, the Gift Entries list, or an Account page, and click **New Gift Entry**.
    
    The Gift Entry Grid opens. If this entry is a single gift entry, there's a single row. If this entry is a batch gift entry with a specific number of gifts, then you see that number of empty rows. If there is no expected number of gifts for the batch, ten rows are shown by default, and more rows can be added.
2. In the Donor field, select a donor, create a donor, or edit the donor details.
    
    - To select an existing donor, search accounts to find the donor of the gift.
    - To create a donor, click ![Expand All icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/resources-product/images/fundraising/icon_expand_all.png) to open the Add or Edit Donor Details window to enter the new donor details.
    - To change or add information to an existing, selected donor, click ![Expand All icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/resources-product/images/fundraising/icon_expand_all.png) to open the Add or Edit Donor Details window to make the update.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note If you add a person account as a donor, and **Automatic Household Naming** is on, select **Auto Create Household** in the Add or Edit Donor Details window. If the donor isn't in a household, Fundraising creates one and adds the donor to it when you process the gift.
    
    If you don’t see the Auto Create Household option in the grid, ask your Admin to add it to your existing gift entry templates. For new templates, clone the default template to get the option.
3. Fill out the remaining fields in the grid to complete the gift entry.
    
    You can set the gift commitment, outreach source code, campaign, designations, and soft credits for the gifts. Gift transactions are matched in the Gift Commitment grid cell. Gifts can be backdated to the date on the check or the date the check was received. You can add up to 50 designations to each gift transaction. For each designation, enter either a percentage or an amount. When you enter a value in one field, the other field calculates automatically. Gift Entry can fetch up to five distinct gift commitments per donor and up to 10 gift transactions per gift received date.
4. To edit any part of the gift, next to the field that needs a change, click ![Edit icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/resources-product/images/fundraising/icon_edit.png).
5. To add a row to the gift batch, from the dropdown list at the end of any of the rows in the batch, select **Add Row**.
6. To remove an entry from the gift batch, from the dropdown list at the end of the row you want to remove, click **Remove Row**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note You can’t remove rows for gift entry records that are already created.
7. Save and process the gifts.
    
    - To process a single gift, click **Process Gift** or **Process & New** to process the single gift and then open the grid to create a new gift entry.
    - To save a gift batch that’s in progress without closing it, click **Save**.
    - To save and close the batch of gift entries, click **Save & Close**.
    - To test your batch for errors before processing it, on the gift batch page, click **Batch Dry Run**.
    - To process a batch of gifts, on the gift batch page, click **Process Batch**.
    
    If you encounter an error during batch processing, the error is posted to the Gift Processing Result field on the Gift Entries table of the gift batch. The rest of the batch is processed, except for the entry with the error. To fix the gift entry error in the grid, click **New Gift Entry** and edit the rows with errors.

## Create Gifts in the Gift Entry Window

Create a standalone gift, create a gift commitment with the first gift transaction, or create an entry for a batch that uses the default gift batch template. The gift can include soft credits or multiple designations. Save time by adding it all in this single, simple Gift Entry window.

The Gift Entry window is active by default. If the Gift Entry Grid is on, the grid replaces this window.

1. In the Fundraising Operations app, open the gift entry form.
    1. For a single gift entry:
        - From the App Launcher (![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/resources-product/images/fundraising/icon_applauncher.png)), find and select **Gift Entries**, and then click **New Gift Entry**.
        - On an Account Record Detail page, in the highlights panel, select **New Gift Entry** from the dropdown.
    2. To add a gift to a gift batch, go to Gift Batches, create a batch or open an unprocessed gift batch, and then click **New Gift Entry**.
2. Select the gift type as **Individual** or **Organizational/Household**.
3. If the donor isn't prepopulated from the Account page, select or add a donor by name or donor ID.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note For an Individual gift type, select a person account as a donor. For Organizational/Household, select a business account.
4. Select the date that you received the gift.
    
    You can backdate the transaction to the date on the check or the date it was received.
5. For a new gift commitment:
    1. Select **New Recurring Gift**.
    2. Enter the effective start date and expected end date for the commitment.
    3. In Gift Transaction Period, select the gift commitment period.
    4. In Gift Transaction Interval, select the gift commitment interval.
    5. In Gift Transaction Day, select which date of the month the gift commitment schedule recurs.
        
        For example: A year-long commitment that's set to start today, end a year from today, with gift transactions made monthly (Gift Transaction Period), 1 every month (Gift Transaction Interval), on the 15th day of the month (Gift Transaction Day).
6. If the gift is fulfilling an existing, active, open gift commitment, select it in the table.
    
    For example, if the Installment Extension Day Count is 10 and the gift received date is March 11, then the date range is March 1 through 21. Commitment Information shows all unpaid gift transactions with a transaction due date that falls within the date range.
    
    The Matching Gift Commitments table lists active commitments with unpaid transactions that have a due date within a predefined window. That window is set according to the value of the Installment Extension Day Count setting. Gift Entry can fetch up to five distinct gift commitments per donor and up to 10 gift transactions per gift received date.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note Installment Extension Day Count is a global setting found in Fundraising Settings in Setup.
7. If the gift is a response to a solicitation, enter the outreach source code. The campaign name is autopopulates after you enter the outreach source code.
8. Enter the amount of the gift.
9. Select the method of the gift payment.
10. Review the Designation Information section for any prepopulated gift designations, and update as required.
    
    For each designation, enter either a percentage or an amount. When you enter a value in one field, the other field calculates automatically. You can add up to 50 designations to each gift transaction.
11. If you mapped custom fields for the gift, under Additional Fields, complete the custom fields.
    
    If no custom fields were mapped for gift entry, the Additional Fields section isn't shown.
12. In the Soft Credit Information section, list the details for any people, businesses, or household members who can get soft credits.
13. To use the values specified on this page as default values in the next gift entry in a gift batch, select **Set As Default**.
14. Save your changes.

SEE ALSO

- [Set Gift Batch Defaults](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_set_gift_batch_defaults.htm&release=264.0.0&type=5 "To enter gift batches more quickly and with fewer errors, set gift batch default values to automatically set common values for gift batches.")
- [Create a Gift Batch](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_create_gift_batch.htm&release=264.0.0&type=5 "Quickly add multiple gift entries that use the same set of fields by creating a gift batch and process the collection of gift entries together. Every gift batch has an associated template that defines a set of fields and their display order in a gift entry. Fundraising provides a default template, and you can create customized templates to meet your unique gift entry needs.")
- [Gift Designations](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_manage_designations.htm&release=264.0.0&type=5 "A gift designation is a fund that represents a specific purpose for a gift, such as an earthquake relocation fund and a fund for after-school care in an underserved community. Quickly allocate incoming donations to specific funds with gift designations.")
- [Gift Commitments](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_gift_commitments.htm&release=264.0.0&type=5 "Use the Fundraising app to manage all types of gift commitments, both monetary and in kind. You can track gifts for particular opportunities and campaigns, change transaction schedules, and update donation amounts. Automated tasks simplify handling recurring donations. You can also easily monitor upcoming, missed, failed, and recently paid and refunded transactions.")