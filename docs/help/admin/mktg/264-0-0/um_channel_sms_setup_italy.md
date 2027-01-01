---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e473c742bd0d35b8339c841bc9fcb08be737fa6a00bbfceb070da87e54303638
title: Set Up SMS for Italy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_setup_italy.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_setup_italy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0635081a2d80070659d975ad2697cee2c666fd3951f07a96721a5989db0ac2c5
description: You can set up one-way sending or two-way sending for Italy. For one-way sending, set up an alphanumeric code either for your own brand or for other brands. For two-way sending, set up a long code. It can take up to 7 business days for the Autorità per le Garanzie nelle Comunicazioni (AGCOM) to approve a code request. After your request is approved, you’re added as a verified sender.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up SMS for Italy

You can set up one-way sending or two-way sending for Italy. For one-way sending, set up an alphanumeric code either for your own brand or for other brands. For two-way sending, set up a long code. It can take up to 7 business days for the Autorità per le Garanzie nelle Comunicazioni (AGCOM) to approve a code request. After your request is approved, you’re added as a verified sender.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions for Service Cloud AND Enterprise and Unlimited Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

## Before You Begin

Before you set up SMS sending in Italy, review the [Guide for Sending SMS in Italy](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_italy.htm&type=5&language=en_US).

Make sure that these requirements are met.

- Your brand name must be between 2 to 11 characters and not begin or end with a space or a slash (/).
- If your company is situated in Italy, you must have a Codice Fiscale (Italian tax code number). Otherwise, you must have an international VAT number.

Before you start the setup, complete these forms.

- [The letter of authorization form](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_setup_italy.htm&release=264.0.0&type=5).
- [The Italy new codes registration document](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_setup_italy.htm&release=264.0.0&type=5).

## Complete the Letter of Authorization Form

You must submit a letter of authorization form on the brand's letterhead when you request a code.

1. Download the [letter of authorization](https://e360management.my.salesforce.com/sfc/p/#7y000005yobl/a/7y00000HQxXJ/tSRgx6k7JRxcTz5tGViaHi9G3f4Fe6n07rtfzcXMAMU) form.
2. Copy the form's contents and paste them on the brand company's letterhead.
3. Complete the document.
4. Print the document, then sign and stamp it with the official company stamp.
5. If your company uses electronic signatures, provide an electronic signature by using a verified digital platform, for example, DocuSign.

## Complete the Italy New Codes Registration Document to Request Codes in Bulk

To request multiple codes, use the Italy new codes registration document.

1. Download the [Italy New Codes Registration](https://e360management.my.salesforce.com/sfc/p/#7y000005yobl/a/7y00000ILZA7/QIhCZM6TDeVsYpgoJ0UbsTC.uhR3jQexar5.qGGGNks) document.
2. Complete the document.
    
    - **Alias (Sender ID)**: The alphanumeric code of the brand. This is case-sensitive.
    - **Company Name**: The official name of the brand company.
    - **Use case**: The reason for the code request.
    - **Company's HQ Country**: The country where the brand company is located.
    - **Tax Number (VAT)**: The VAT number of the brand company.
    - **Fiscal code**: The local tax identification number of the brand company. If the brand company doesn't have a Fiscal code, use the VAT number.
    - **Certified email**:
        - Posta Elettronica Certificata (PEC) email address for a local brand company.
        - Official corporate email address for an international brand company.
    - **Company address**: The official address of the brand company.
    - **Company Contact**: Email address or phone number of the authorized contact for the brand company.

## Request an Alphanumeric Code for Your Own Brand

To use your brand name as the sender name in messages, request an alphanumeric code.

1. From Setup, in the Quick Find box, enter SMS, and then select **SMS Codes**.
2. Click **Request Code**.
3. Define the country and code type.
    1. For country, select **Italy**.
    2. For code type, select **Pre-registered Alpha**.
    3. Select the quantity of alphanumeric codes that you need, and click **Next**.
4. Select **Brand owner**, and click **Next**.
5. Review the code request overview screen, and click **Next**.
6. Enter the alphanumeric code that you want to register.
7. Select the type of marketing content that you intend to send, and click **Next**.
    
    For more information on the type of marketing content, see [Types of Marketing Content](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_italy.htm&release=264.0.0&type=5).
8. Enter the contact information of the authorized person from your company, and click **Next**.
9. Enter your company information, and click **Next**.
10. Upload the completed letter of authorization form.
11. Submit your request.

## Request an Alphanumeric Code on Behalf of Other Brands

To set other brands as the sender name in messages, request an alphanumeric code.

1. From Setup, in the Quick Find box, enter SMS, and then select **SMS Codes**.
2. Click **Request Code**.
3. Define the country and code type.
    1. For country, select **Italy**.
    2. For code type, select **Pre-registered Alpha**.
    3. Select the quantity of alphanumeric codes and click **Next**.
4. Select **Enterprise/Agent/Service provider**.
5. Select **No** to request codes through this setup.
6. Select **Yes** to confirm that you previously submitted the letter of authorization, and click **Next**.
7. Review the code request overview screen, and click **Next**.
8. Enter the alphanumeric code.
9. Select the type of marketing content that you intend to send.
    
    For more information on the type of marketing content, see [Types of Marketing Content](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_italy.htm&release=264.0.0&type=5).
10. Confirm that you’re authorized to send SMS for this brand, and click **Next**.
11. Enter the official name of the authorized person from your company.
12. Enter how your company represents the brand company.
13. Upload the completed letter of authorization form and Italy new codes registration document.
14. Submit your request.

## Request a Long Code

To communicate with your customers by using a dedicated phone number, request a long code.

1. From Setup, in the Quick Find box, enter SMS, and then select **SMS Codes**.
2. Click **Request Code**.
3. Define the country and code type.
    1. For country, select **Italy**.
    2. For the code type, select **Long Code**.
    3. Select the quantity of codes, and click **Next**.
4. Review the code request overview screen, and click **Next**.
5. Enter how your company represents the brand company, and click **Next**.
    
    For example: I am sending order confirmations. I need to provide 2-way support for customers. During customer registration opt-in is collected. The frequency of messages per month is 2 to 3.
6. Enter your email address and phone number, and click **Next**.
7. Enter your company name, and click **Next**.
8. Submit your request.

You're notified via email about the status of your request. You can view the status of the request in the **SMS Codes** tab.

- **New**: The submitted request is received but not yet processed.
- **Pending** or **Under-Verification**: The submitted request is being verified.
- **Waiting For Customer**: The submitted request needs additional information. To check and correct the errors, see the automated email notification.
- **Completed**: The submitted request is verified and accepted.