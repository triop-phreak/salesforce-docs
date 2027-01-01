---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 207032e72e8087e7eb8b50aae02c390170331d27e8be62ce5702fae0851e90f8
title: Administer the Email Header
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_administer_email_header.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_administer_email_header.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d4727e216c046b092e9d2e2a392802048d4a6397ec930d4a4825753bdbe818c
description: Show business users who an email is going to, and who it is sent from, as part of the Distributed Marketing preview. The To information displays the standard Name and Email Address fields on the recipient’s contact or lead record. The From information displays the standard Name and Address fields on the record of the running user or record owner.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Administer the Email Header

Show business users who an email is going to, and who it is sent from, as part of the Distributed Marketing preview. The To information displays the standard Name and Email Address fields on the recipient’s contact or lead record. The From information displays the standard Name and Address fields on the record of the running user or record owner.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18215e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18215e38 ">To Administer the Email Header</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18215e38 ">DMAdministrator License permission set and Administrator permission (mcdm_15
              namespace) are required.</td>

          </tr>
        </tbody>
      </table>

Here are some considerations for displaying the email header information:

- Display the email header information only if you’re using the standard Distributed Marketing sender profile. The email header information doesn’t update to show custom solutions, such as dynamic sender profiles.
- When enabled, email header information appears in the Distributed Marketing personalization modal preview. It’s not shown when editing.
- This global setting applies to all users.

Follow these steps to administer the email header:

1. In Salesforce, from the App Launcher, find and open **Distributed Marketing Administration**.
2. Select the **Email Header** section.
3. To display Send To information, enable the **Display “Send To” Information?** option.
4. To display Send From information, enable the **Display “Send From” Information?** option and select the Send From options to enable for your users. A default option is required.