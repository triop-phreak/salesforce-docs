---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 139d5d36b0a38c38785687faa4f41ab418533e5ae4b00219059e4812dbd3de8a
title: Create and Submit a Medical Inquiry
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_medical_inquiries_create_inquiry.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_create_inquiry.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: caca5bca971b3a2ba98613576db60745fa8e2b6fdc71838008bc94ee7d3f6cfe
description: As a sales representative, use the straightforward and easy-to-navigate Medical Inquiries feature to create and submit accurate and comprehensive concerns and questions from healthcare professionals. Use the web or mobile interface to log initial inquiries, add relevant files and images for context, and monitor case progress while on the move. Maintain compliance and adhere to your organization’s policies, regulations, and custom checks by adding mandatory signatures and attachments during inquiry submission.
products:
  - Life Sciences
release: "264"
---
# Create and Submit a Medical Inquiry

As a sales representative, use the straightforward and easy-to-navigate Medical Inquiries feature to create and submit accurate and comprehensive concerns and questions from healthcare professionals. Use the web or mobile interface to log initial inquiries, add relevant files and images for context, and monitor case progress while on the move. Maintain compliance and adhere to your organization’s policies, regulations, and custom checks by adding mandatory signatures and attachments during inquiry submission.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d180639e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180639e66 ">To create and submit a medical inquiry:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180639e66 ">
              <p>Life Sciences Core </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Life Sciences Field Sales Representative</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, go to **Inquiries**.
2. Click **New**.
    
    The New Inquiry window appears.
3. On the New Inquiry window, select Type as **Medical Inquiry**.
4. Specify other inquiry details.
5. Enter the case details, such as the account of the healthcare professional, origin, and description.
6. Save your changes.
    
    Medical Inquiries creates the inquiry record, and the Inquiry record page appears. The status and the account of the inquiry are set to the values in the associated case.
7. Add a question to the inquiry.
    1. On the Questions tab, click **New**.
        
        The New Inquiry Question window appears. The case and inquiry are auto-populated.
    2. Enter the inquiry question and additional comments.
    3. Save your changes.
8. Add your signature to the inquiry question.
    1. On the Inquiry record page, click **Add Signature**.
    2. On the Review & Sign window, enter your signature and click **Accept**.
        
        The status of the inquiry changes to Signed.
9. Add the healthcare professional’s preferred response mode.
    1. On the Inquiry record page, click **Add Response Preference**.
    2. On the Select Response Preference window, select a contact point address, contact point email, or contact point phone.
    3. Save your changes.
        
        The Response Contact Point Record ID field shows the selected mode of response.
10. Add attachments and topics, if required.
11. Click **Submit**.
    
    The status of the inquiry changes to Submitted. The inquiry is moved to the medical science liaison’s queue, who then reviews and responds to the questions.

#### See Also

- [_Salesforce Help_: Medical Inquiries](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_intro.htm&language=en_US)