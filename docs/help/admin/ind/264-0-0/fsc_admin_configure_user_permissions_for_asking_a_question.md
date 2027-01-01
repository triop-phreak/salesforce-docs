---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67daab4c1c02e7f262b6cf21c066627cfecfe42727c83f278498c901c5429f17
title: Configure User Permissions to Ask a Question
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_configure_user_permissions_for_asking_a_question.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_configure_user_permissions_for_asking_a_question.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86a3d8fbe1d75b591e514aee3312d70c09f523423b79524fd3eeabe766a4decc
description: Give your portal users the necessary permissions to post a question about a topic and start a discussion in the Financial Services Client portal. Your portal users can use the Ask a Question feature on the portal to post questions.
products:
  - Financial Services
release: "264"
---
# Configure User Permissions to Ask a Question

Give your portal users the necessary permissions to post a question about a topic and start a discussion in the Financial Services Client portal. Your portal users can use the Ask a Question feature on the portal to post questions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Professional, Enterprise, and Unlimited editions where <span>Financial Services Cloud</span> license is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d118815e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118815e57 ">To update field-level security and to edit system permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118815e57 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Update the field-level security for Account Number, Balance, and Status fields on the Financial Account object.
    1. In Setup, go to **Object Manager**.
    2. In the Quick Find box, enter Financial Account, and select **Financial Account**.
    3. Select **Fields & Relationships**.
    4. Select **Account Number**.
    5. Click **Set Field-Level Security**.
    6. For the cloned community user profile, select **Visible** and deselect **Read-Only**.
    7. Save your changes.
    8. Repeat these steps for the Balance and Status fields on the Financial Account object.
2. Update the cloned community user profile.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Select the cloned community user profile.
    3. Under System, select **System Permissions** and click **Edit**.
    4. Next to **Assign Topics**, select **Enabled**.
    5. Save your changes.