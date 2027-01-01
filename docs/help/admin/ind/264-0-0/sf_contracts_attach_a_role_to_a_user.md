---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62cee8617dc8ec4ced60e445e1a9e490b63897b0bcec202cbac4decefe89c11a
title: Attach a Role to a User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_attach_a_role_to_a_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_attach_a_role_to_a_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7da37b468194ec752efa59395d76b1c64ee58d9215eb2797a3de4bcd384ba56d
description: After you create a role and a user, attach the role to the user.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Attach a Role to a User

After you create a role and a user, attach the role to the user.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49366e82">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49366e85">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d49366e82 ">To enable Einstein and Contracts AI settings </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d49366e85 ">
              <p>Contracts AI Clause Designer</p>
              <p>AND</p>
              <p>Prompt Template Manager</p>
              <p>AND</p>
              <p>NLP Service</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Scoring Framework Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Log in to your AWS account.
2. Open the role you created.
3. In the Trust relationships tab, click **Edit trust policy**.
4. Click **Add** next to Add a principal.
5. Select **IAM users** as the Principal type.
6. Paste the user ARN value as the ARN.
7. Click **Add principal**.
8. Copy and save the role ARN value from the role window.
    
    You need this ARN value to create the external named credential.
9. Click **Update policy**.