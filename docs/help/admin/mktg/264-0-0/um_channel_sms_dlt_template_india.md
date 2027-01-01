---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f60eb7bd15c05f638a9833fbe59f47c5c374ab10079293dfc3953082fb4ad7b
title: Set Up SMS for India
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_dlt_template_india.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_dlt_template_india.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 715502d6b0ce5835a0ced8540989420ba9d9e08ef58ef14cdc26ca93d3785bd1
description: To send SMS messages in India and comply with Telecom Regulatory Authority of India (TRAI) regulations, upload your registered brand headers and templates in Salesforce Setup. This process verifies the SMS traffic through the Distributed Ledger Technology (DLT).
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up SMS for India

To send SMS messages in India and comply with Telecom Regulatory Authority of India (TRAI) regulations, upload your registered brand headers and templates in Salesforce Setup. This process verifies the SMS traffic through the Distributed Ledger Technology (DLT).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions for Service Cloud AND Enterprise and Unlimited Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

Before you set up SMS sending in India, review the [Guide for Sending SMS in India](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_india.htm&release=264.0.0&type=5 "In India, the Telecom Regulatory Authority of India (TRAI) enforces strict Distributed Ledger Technology (DLT) guidelines to combat spam messages and streamline SMS campaigns. To send SMS messages in India, all businesses must register as a Principal Entity (PE) and get preapproval on their headers (sender IDs) and message templates.").

## Upload India DLT Headers and Templates

Before you begin, complete these requirements.

- Register your brand and obtain a 19-digit PEID from a DLT operator, such as Vodafone, Jio, or Airtel.
- Verify that your PEID is correctly associated with your account.
- Download your approved headers and templates from the DLT portal.
- Prepare a .csv file that contains these exact column headers: `Template ID`, `Template Name`, `Type`, `Header`, `Template Message`, `Approval Status`, and `Status`.
- Format the .csv filename to start with your 19-digit PEID. For example, `1107161234500010_templates.csv`.

1. From Setup, use the Quick Find box to find and select **India DLT Headers & Templates**.
2. Click **Upload DLT Templates**.
3. Select the appropriate business unit, workspace, and CMS folder where you want to store your template.
4. To upload the DLT template, click **Upload Files** or drag the file.
5. When the progress shows 100%, click **Done**.
6. Verify that your DLT templates appear in the selected CMS folder.
7. To activate your headers, go to the **SMS Codes** page and click **Request Code**.
8. Select **India** as the country and select **Headers** as the code type.
9. Review the list of headers automatically detected for your PEID, and then click **Finish**.

Your headers appear in the SMS Codes page as **Active**. You can now select these headers when you draft an India SMS campaign. See [Create an SMS Message from a DLT Template](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_sms_dlt_template_create.htm&type=5&language=en_US) for more details.