---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15c0d8b39a0c1aaec5a493d866e7ebfa96d17c556cb1e848ff0e989049bbf04e
title: Import Person Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/importing_my_person_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.importing_my_person_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 124566a25eaa76919301fc396a324fdffb20c9ff94ad9c0c3835eb839c679c0a
description: With the Data Import Wizard, you can import person accounts that you own.
release: "264"
---
# Import Person Accounts

With the Data Import Wizard, you can import person accounts that you own.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74838e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74838e66 ">To import your own person accounts:</td>

            <td class="slds-cell-wrap" id="importing_my_person_accounts__permissions" style="vertical-align:top;" headers="d74838e66 ">
              <p>Create on accounts</p>
              <p>AND</p>
              <p>Read on
                contacts</p>
              <p>AND</p>
              <p>Import Personal Contacts</p>
              <p>AND</p>
              <p style="margin-bottom:0;">At
                least one person account record type available from your profile or
                permission sets</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important Salesforce has replaced the individual import wizards for accounts, contacts, and other objects with the Data Import Wizard. Individual import wizards open in small windows, while the Data Import Wizard opens in a full browser with dataimporter.app at the end of the URL. From Setup, enter Data Import Wizard in the Quick Find box, then select **Data Import Wizard**. The options you see depend on your permissions.

To understand how person account records are matched to prevent duplicates, see [What Is Imported for Person Accounts?](https://help.salesforce.com/s/articleView?id=xcloud.importing_what_person_accounts.htm&release=264.0.0&type=5 "The Data Import Wizard prevents creating duplicate person accounts by matching records according to one of the following fields: Account Name, Salesforce ID, Email, or an external ID field. In your import file, include a column for the field that you’re using for record matching."). If your administrator renamed “person account” to another term, the Data Import Wizard refers to the new name.

1. To import your person accounts, from your personal settings, enter Import, then select **Data Import Wizard**.
    
    Alternatively, click **Import Person Accounts** in the Tools area of the accounts home page.
2. For best results, perform all the steps listed on the introductory page.
3. To begin your import, click **Start the Import Wizard**
4. Select the **Person Accounts** object.
5. Select the record type that you want to assign to the records in your import file.
6. Select the field that you are using to match existing records in Salesforce with records in your import file. If your records don’t have external IDs, the External ID option is disabled.
7. If you are inserting new records and updating existing records at the same time, choose whether to override the record types of existing records.
8. Complete the other settings depending on the setup of your org, such as whether workflow rules are triggered and contacts are added to campaigns.
9. Upload your import file. To provide the location of your import file, click **Browse**.
10. Select the character encoding of your import file. You can usually accept the default value.
11. Click **Next**.
12. Map the fields in your import file to the appropriate Salesforce fields by matching the fields on the right, which include all the columns in your import file, with the appropriate Salesforce field on the left. If the column labels in your import file exactly match field labels in Salesforce, the wizard maps those fields for you. However, if two or more of your file’s column labels match a field in Salesforce, map the fields manually.
    
    Some Salesforce fields cannot be updated using import, for example, Created Date and Last Modified Date. So even if you use an exported report as your import file, some Salesforce fields in your file cannot be mapped.
13. Click **Next**. The import wizard warns you if you have not mapped all the fields in your import file. Unmapped field values are not imported.
14. Read any warning messages that the import wizard displays. To return to earlier steps and resolve potential problems, select **Previous**.
15. To submit your import request, click **Start Import**.
16. A message informs you that the import has started. When the import operation is finished, you receive an email from Customer Support.
17. To exit the wizard, click **Finish**.
18. To view the status of your recent import jobs, from Setup, enter Data Import Wizard, then select **Data Import Wizard**.