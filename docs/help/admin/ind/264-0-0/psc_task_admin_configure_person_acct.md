---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 591c0d5cdf31b677bd299f5aa3707e15cc4f8f0570bbff53136b12fc0f628f7c
title: Set Up Person Accounts in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_task_admin_configure_person_acct.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_task_admin_configure_person_acct.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c13f13112568339b19adc24da7355bb5a0c7a24c734152b993c723ff25e636ed
description: To store information about constituents from the Account and Contact objects as Person Accounts, enable Person Accounts in Setup.
products:
  - Public Sector
release: "264"
---
# Set Up Person Accounts in Public Sector

To store information about constituents from the Account and Contact objects as Person Accounts, enable Person Accounts in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72224e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72224e63 ">To enable person accounts: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72224e63 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View All Profiles</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_important.png)

Important You can’t turn off Person Accounts after they’re enabled. Before enabling Person Accounts, use a sandbox to preview how they affect your Salesforce org.

1. From **Setup**, in the Quick Find box, search for and select **Person Accounts**.
2. Acknowledge the implications of using person accounts.
3. Verify that the Account object has at least one record type.
4. Verify that user profiles that have Read permission on Accounts also ohave Read permission on Contacts.
5. Set the org-wide default sharing for Contacts to **Controlled by Parent** or set the sharing settings for Accounts and Contacts to **Private**.
6. Turn on Person Accounts.
    
    Salesforce creates the person account record type. If needed, create additional record types for Person Accounts.
7. Assign the person account record type to user profiles.

#### See Also

- [Person Accounts in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_psc_data_model_person_account.htm&release=264.0.0&type=5 "Use person accounts to represent constituents who apply for licenses, permits, programs, benefits, grants, and services.")
- [Assign Record Types and Page Layouts in the Enhanced Profile User Interface](https://help.salesforce.com/s/articleView?id=platform.users_profiles_record_types.htm&type=5&language=en_US)
- [Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person.htm&type=5&language=en_US)
- [Video: Prepare Your Organization for Person Accounts](https://www.youtube.com/watch?v=OBLdM0uDvRA)
- [Video: Configure and Set Up Person Accounts](https://youtu.be/edoaffBF_vw?si=fSd63-zR8PdVO7mp)