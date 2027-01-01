---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c71c2b48045f16d04da04aa9a094c0d5f936fc4ba684abe8b7649698daccc32b
title: Set Up an Email Address for Automated Process User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_pharmacy_benefits_reverification_set_up_automated_process_user_email_address.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_pharmacy_benefits_reverification_set_up_automated_process_user_email_address.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: edd9f22dbdbf186d51400a5cc96cd5dce6e3bdc6a723b44e45db99a0f560c78d
description: Configure process automation settings by adding an email address to send emails to payers and healthcare professionals from the orchestrator.
products:
  - Life Sciences
release: "264"
---
# Set Up an Email Address for Automated Process User

Configure process automation settings by adding an email address to send emails to payers and healthcare professionals from the orchestrator.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Health Cloud or Life Sciences Cloud license. It's also available with these add-on licenses: Agentforce for Life Sciences Cloud or Agentforce for Health Cloud, Flex Credits Metering, Agentforce Employee Agent, Einstein GPT Platform, Einstein GPT Copilot, Einstein GPT Trust, Genie Data Platform Starter, and Einstein GPT Prompt Builder.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d185243e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d185243e68 ">To modify organization-wide addresses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d185243e68 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note To send emails from Salesforce, Life Sciences Pharmacy Benefits Reverification requires domain-level and user-level email verification. Email delivery fails if either the user's email address or the email-sending domain is unverified. See [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&type=5&language=en_US).

Make sure that you [set up organization-wide Email addresses](https://help.salesforce.com/s/articleView?id=sales.emailadmin_manage_orgwide_email_addresses.htm&type=5&language=en_US) and select the purpose as User Selection, or User Selection and Default No-Reply Address.

1. From Setup, in the Quick Find box, enter Process Automation Settings, and then select **Process Automation Settings**.
2. In Automated Process User Email Address, enter the organization-wide email address that you created.
3. Save your changes.

#### See Also

- [Organization-Wide Email Addresses](https://help.salesforce.com/s/articleView?id=sales.orgwide_email.htm&language=en_US)