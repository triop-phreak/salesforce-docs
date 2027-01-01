---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7e2c3c40b4da85ebe0d9711e649395f0901491204acf351fae0da7866b73bb2
title: Create a Referral Acknowledgement Email to a Referring Provider with Einstein
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_einstein_referral_mail_provider.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_einstein_referral_mail_provider.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d18e344ed78c9a5478b608349746d84177d8606d1b2cf5c654bcbb261592ef03
description: As a referred healthcare provider, enhance engagement and boost productivity by sending a personalized email to your referring provider. Use the built-in Draft Referral Acknowledgement Email to Provider prompt template on the provider record page to create a rich-text email message acknowledging the receipt of a patient referral. Provide the clinical service request associated with the referral as an input to the prompt and enjoy the benefits of AI with an effective and customized referral acknowledgement email.
products:
  - Health
release: "264"
---
# Create a Referral Acknowledgement Email to a Referring Provider with Einstein

As a referred healthcare provider, enhance engagement and boost productivity by sending a personalized email to your referring provider. Use the built-in Draft Referral Acknowledgement Email to Provider prompt template on the provider record page to create a rich-text email message acknowledging the receipt of a patient referral. Provide the clinical service request associated with the referral as an input to the prompt and enjoy the benefits of AI with an effective and customized referral acknowledgement email.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and Einstein for Service or Einstein for Sales add-on license</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Health Cloud Einstein 1 Edition</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d226408e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d226408e68 ">To create a referral acknowledgement email:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d226408e68 ">
              <p>Health Cloud Foundation permission set</p>
              <p>AND</p>
              <p>Einstein for Service Innovations permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Einstein Sales Emails permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important This tool uses generative AI, which is known to include inaccurate or harmful responses. Before using the generated email content, review the output for accuracy and safety. You assume responsibility for the output when creating the email content.

1. Go to the referring provider’s record page.
    
    Depending on your org’s configuration, go to either the provider’s Account page or Contact page.
2. In the Activity section, click ![Email icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/email_icon.png).
    
    The To field is auto-populated with the email ID of the referring provider.
3. Click **Draft with Einstein**.
4. In the Draft an Email with Einstein section, select **Draft Referral Acknowledgement Email to Referring Provider**.
5. Select the clinical service request that’s associated with the patient referral.
6. Click **Continue**.
    
    Einstein analyzes your request and generates a draft referral acknowledgement email based on the clinical service request and referral details. If the relevant source information isn’t available, Einstein skips such details when generating the content.
7. Replace any placeholder text in the email with appropriate content and review the draft.
8. Click **Done**.
9. Verify that all the details are correct and click **Send**.
    
    Salesforce sends the email to the referring provider.

#### See Also

- [_Salesforce Help_: Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai.htm&type=5&language=en_US)
- [_Salesforce Help_: Set Up Einstein Embedded AI for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_admin_einstein_embedded_ai.htm&type=5&language=en_US)