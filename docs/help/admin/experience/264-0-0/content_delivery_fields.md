---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5f280c4e4027d5a051bb42102677a8064248a2e6c46c45121c43df4cd501a9a
title: Content Delivery Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/content_delivery_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.content_delivery_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ccc6e8cfb4707ce60afaead3d9e5bb5792522aad86a13bcface4306279b65b4
description: This table provides a description of the fields that make up a content delivery. These fields are on the create-delivery wizard, the Content Deliveries related list, or the delivery details page.
products:
  - Experiences
release: "264"
---
# Content Delivery Fields

This table provides a description of the fields that make up a content delivery. These fields are on the create-delivery wizard, the Content Deliveries related list, or the delivery details page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>All</strong> Editions except
                <strong>Database.com</strong>
              </p>
              <p style="margin-bottom:0;">Salesforce CRM Content
                available in: <strong>Contact Manager</strong>,
                <strong>Group</strong>, <strong>Professional</strong>,
                <strong>Enterprise</strong>, <strong>Performance</strong>,
                <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions
              </p>
            </td>

          </tr>
        </tbody>
      </table>

 
| Field | Description |
| --- | --- |
| Allow Recipient to View in the Browser | If checked, the content delivery can be viewed in a custom web page. On the delivery details page, this field is labeled Allow View in the Browser. |
| Allow Recipient to Download as PDF | If checked, the content delivery converts Microsoft® Word, Excel, and PowerPoint files into PDF files and gives the recipient the option of downloading the PDF. If the file you upload is not a PDF, Word, Excel, or PowerPoint file, this option doesn’t appear in the create-delivery wizard. On the delivery details page, this field is labeled Allow Download as PDF. |
| Allow Download in Original Format | If checked, the content delivery allows recipients to download the original file. In the create-delivery wizard, this field is called Allow Recipient to Download as \[file type\] where \[file type\] is the original file's file type, such as .ppt, .pdf, or .doc. |
| Author | For Salesforce CRM Content files, the user who published the file. (Read only) |
| Content Delivery Name | The name assigned to the content delivery. By default, the Content Delivery Name includes the file name and the creation date. |
| Content Delivery Opens Latest Version | For Salesforce CRM Content files, this flag indicates that the recipient of a content delivery sees the most current version of a file. For example, if a file is updated between the delivery-creation date and today's date, a recipient who views the delivery today sees the newest version. |
| Content Delivery Expires | A flag that indicates whether access to the content delivery expires on the expiration date. In the create-delivery wizard, this flag corresponds to the checkbox next to the Remove access to content on field. |
| Created By | The user who created the content delivery, including creation date and time. (Read only) |
| Description | For Salesforce CRM Content files, the description provided when the file was published. (Read only) |
| Expiration Date | The date when the content delivery can no longer be viewed. In the create-delivery wizard, this is the date entered in the Remove Access to Content on field. |
| File Downloaded | A flag that indicates whether a file in the content delivery was downloaded. For example, if a content delivery includes options to view the content in a browser, download the content in its original file format, and download the content as a PDF file, this flag is checked if the recipient downloads the original file or the PDF file. (Read only) |
| Internal View | A flag that indicates whether a Salesforce user viewed the content delivery. A view is considered internal if the user opens the delivery URL from within Salesforce, for example by clicking **View** on the Content Deliveries related list or clicking the delivery URL on the delivery detail page. If the user copies the URL and pastes it into a browser, the view is considered external. (Read only) |
| Last Modified By | The user who last modified the content delivery, including modification date and time. (Read only) |
| Last Viewed | The date and time on which the content delivery was last viewed. A view is one click of the content-delivery URL. (Read only) |
| Notify Me of First View or Download | If checked, the user who created the content delivery receives an email notification the first time the content delivery URL is clicked. |
| Owner Name | The user who owns the content delivery. (Read only) |
| Related To | The record that the content delivery is associated with, such as an account, opportunity, or custom object. Users with sharing access to the record can click it to view more details. |
| Require Password to Access Content | If checked, the recipient must enter the provided password before viewing the content delivery. The password appears when the content delivery is generated and for the life of the delivery on the delivery detail page. |
| Title | For Salesforce CRM Content files, the title of the file included in the content delivery. (Read only) |
| View Count | Total number of views for the content delivery, including internal and external. (Read only) |

#### See Also

- [Set Up Content Deliveries](https://help.salesforce.com/s/articleView?id=experience.content_delivery_about.htm&release=264.0.0&type=5 "A content delivery allows you to convert documents such as Microsoft® PowerPoint and Word files into an optimized web-based version for easy online viewing. After you create your delivery, you can send its encrypted URL to any recipient, such as leads, customers, partners, and colleagues, and then track how often people view or download the content. Content deliveries are available in Salesforce Classic only. However, Lightning Email generates delivery-based links as email attachments for Lightning Experience users who have access to the Content Deliveries feature.")