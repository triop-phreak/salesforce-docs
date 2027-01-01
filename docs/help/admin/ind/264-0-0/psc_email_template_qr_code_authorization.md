---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40450daa003d8caab766f407cdc8f12b8ff5e339b3026a44bc1010a64926a0fc
title: Create an Email Template with a QR Code for a Business License or Permit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_email_template_qr_code_authorization.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_email_template_qr_code_authorization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0517defc17103a309ea5e3c305375c697a66d7cd064f71b9ecf73ef6a02990e
description: Create an email template that includes a QR Code that someone can scan to see their business license or permit.
products:
  - Public Sector
release: "264"
---
# Create an Email Template with a QR Code for a Business License or Permit

Create an email template that includes a QR Code that someone can scan to see their business license or permit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119376e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119376e63 ">To create email templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119376e63 ">Lightning Experience User</td>

          </tr>
        </tbody>
      </table>

When a business license application or an individual application is approved, enable approvers to use the Send Email action to email a QR code to the applicant that confirms the authorization. Use a QR Code generator to create the code image, and then create an email template with a QR code that opens a business license record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note The email recipient who scans the QR code must have Read access to business license records to open the record detail page.

1. From the App Launcher, find and select **Email Templates**.
2. Click **New Email Template**.
3. Enter a name for the template, and select the folder where you want to save it.
4. Compose the message.
    1. Enter a descriptive subject.
    2. In HTML Value, write the body of the email.
        
        - To insert merge fields, click ![Insert merge field icon, which is two curly brackets](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_merge_field.png), and then select fields.
        - To add a QR code, add an image and then, to add a URL to the image tag, click **Source**. The URL includes the business license record ID. The HTML for the image tag looks like this: `<img src= "https://[domain]/qrcode/{{{BusinessLicense.Id}}}" alt="QRCode"/>`
        
        ![The Message Content section of the email template that shows sample HTML body text](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_qr_code_email.png)
5. Save your work.

The HTML for this sample email template looks like this.

```
<html style="overflow-y: hidden;">
<head>
<title></title>
</head>
<body style="height: auto; min-height: auto;"><br />
Hello, <br />
<br />
Your business license application has been approved. Here are the details.<br />
<br />
<table><tbody>
<tr><td><b>Name:</b></td><td> {!BusinessLicense.Name}</td>
<tr><td><b>Authorization Id:</b></td><td> {!BusinessLicense.Identifier}</td>
<tr><td><b>Issuer:</b></td><td> {!BusinessLicense.Issuer}</td>
<tr><td><b>Period Start:</b></td><td> {!BusinessLicense.PeriodStart}</td>
<tr><td><b>Period End:</b></td><td> {!BusinessLicense.PeriodEnd}</td>
<tbody></table>
<br />
Scan the QR Code to get your license.<br />
<br />
<img src="https://<your domain name>/qrcode/{{{BusinessLicense.Id}}}" alt="QR Code" />
<br />
Thank you,<br />
City of Cosville</div>
</body>
</html>
```

#### See Also

- [Email Templates in Lightning Experience](https://help.salesforce.com/s/articleView?id=sales.email_templates_lightning_parent.htm&type=5&language=en_US)