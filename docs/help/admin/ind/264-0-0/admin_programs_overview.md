---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e35f44f5edbb51f422d707d2de09a43468756aad3a9ce52a34c0392707c22fd3
title: Manage Care Program Enrollment Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_programs_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_programs_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41e06e9adf50411d1d549367190337596424ad36d782295a4fc714876d05d47c
description: Give your users a streamlined, guided care program enrollment process. Use Flow Builder to clone and configure the Program Enrollment flow and take advantage of the rich care program management data model.
products:
  - Life Sciences
release: "264"
---
# Manage Care Program Enrollment Flows

Give your users a streamlined, guided care program enrollment process. Use Flow Builder to clone and configure the Program Enrollment flow and take advantage of the rich care program management data model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
              or Life Sciences Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

## Considerations for Program Enrollment

You can enroll a care program enrollee in the same program only once. When you create a program enrollment record for an existing care program enrollee and program combination, the operation fails with this error: The selected enrollee is already associated with the program. Specify another program or enrollee and try again.

This constraint also applies to bulk operations. For example, when you use Data Loader to create program enrollment records for the same care program enrollee and program, the duplicate records fail with the same error. Make sure that each record in your data load has a unique care program enrollee and program combination.

- **[Configure User Permissions and Sharing Rules](https://help.salesforce.com/s/articleView?id=ind.admin_programs_perms_sharing.htm&release=264.0.0&type=5)**  
    Set up organization-wide default sharing settings and grant specific access to the objects that make up a care program. Create and clone permission sets to give users the correct access to forms and other data.
- **[Create User Records for Care Program Site Participants](https://help.salesforce.com/s/articleView?id=ind.admin_programs_create_users.htm&release=264.0.0&type=5)**  
    Create user records that include permission for participants to log in to a site in order to review and consent to the related forms. Person accounts store information about specific people by combining certain account and contact fields into one record. Person accounts are the recommended record types for care plan participants.
- **[Create a Care Program and Add Related Records](https://help.salesforce.com/s/articleView?id=ind.admin_programs_create_program.htm&release=264.0.0&type=5)**  
    To create a care program, define the program and the relationships and activities within it. Also create a care program product and care program provider and other records as needed.
- **[Create a Care Program Goal](https://help.salesforce.com/s/articleView?id=ind.create_care_program_goals.htm&release=264.0.0&type=5)**  
    Create a Care Program Goal, and associate it with a care program.
- **[Care Program Providers](https://help.salesforce.com/s/articleView?id=ind.admin_associate_hp_cp.htm&release=264.0.0&type=5)**  
    To help a care team identify the primary healthcare practitioner associated with a care program provider, create an association between the practitioner and the provider. This link also allows the care team to look up all the healthcare practitioners involved with a care program provider.
- **[Configure the Program Enrollment Flow](https://help.salesforce.com/s/articleView?id=ind.admin_programs_configure_enrollment_flow.htm&release=264.0.0&type=5)**  
    Use Flow Builder to automate your care program enrollment process. The enrollment flow helps your users select a program, add related products and providers, and capture the participant’s consent.