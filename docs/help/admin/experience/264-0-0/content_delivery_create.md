---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b8b1a39950cb42e9b014d56a394610ea8e8dcfb76b8252b6ed146c5d9b31cb8
title: Create Content Deliveries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/content_delivery_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.content_delivery_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b80f5788648d26dc47f72cc0cde44c4a6d2bc29211a76aaef7b96a3e19ecc2df
description: A content delivery lets you convert documents such as Microsoft® PowerPoint and Word files into an optimized web-based version for easy online viewing. After you create your delivery, you can send its encrypted URL to any recipient, such as leads, customers, partners, and colleagues, and then track how often people view or download the content. Content deliveries are available in Salesforce Classic only. However, Lightning Email generates delivery-based links as email attachments for Lightning Experience users who have access to the Content Deliveries feature.
products:
  - Experiences
release: "264"
---
# Create Content Deliveries

A content delivery lets you convert documents such as Microsoft® PowerPoint and Word files into an optimized web-based version for easy online viewing. After you create your delivery, you can send its encrypted URL to any recipient, such as leads, customers, partners, and colleagues, and then track how often people view or download the content. Content deliveries are available in Salesforce Classic only. However, Lightning Email generates delivery-based links as email attachments for Lightning Experience users who have access to the Content Deliveries feature.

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
              <p>Available in: <strong>All</strong> Editions except <strong>Database.com</strong></p>
              <p style="margin-bottom:0;">Salesforce CRM
                Content available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>,
                <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46340e90">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46340e90 ">To create content deliveries from a shared library in Salesforce CRM
              Content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46340e90 ">
              <p>Member of the library</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Deliver Content checked in your library
                permission definition</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46340e90 ">To create content deliveries from a personal library in Salesforce CRM
              Content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46340e90 ">Create Content Deliveries</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46340e90 ">To create content deliveries (non-Content user):</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46340e90 ">Create Content Deliveries</td>

          </tr>
        </tbody>
      </table>

A content delivery can be created from the Content Deliveries related list on most Salesforce objects. Salesforce CRM Content users can also create a content delivery from the content details page or the Related Content related list.

1. From the Content Deliveries related list, Related Content related list, or the content details page, click **Deliver Content**.
2. Upload a file.
3. Optionally, modify the Delivery Name field. This name identifies your content delivery in Salesforce. We recommend using a name that makes the delivery easily distinguishable from other deliveries on the same record. The default delivery name includes the file name and today’s date.
4. Select the delivery methods that determine how your content can be viewed. The options that appear depend on the file format you uploaded.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <tbody><tr class="">
              <td class="slds-cell-wrap">
                <samp class="parmname">Allow Recipient to View in the Browser</samp>
              </td>
              <td class="slds-cell-wrap">Creates an online version of the file that recipients can view in their
                browser.</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">
                <samp class="parmname">Allow Recipient to Download as [file type]
                  file</samp>
              </td>
              <td class="slds-cell-wrap">Lets the recipient of your content delivery view the content in its original
                format. For example, if you uploaded a Microsoft® Word file, this field is
                <samp class="parmname">Allow download as .doc file</samp>.<p>If a preview of the file
                  doesn’t exist in Salesforce, users can download the delivered file regardless of
                  whether downloading is allowed. File previews are made the first time they are
                  requested in Salesforce, but not before. Viewing a file’s detail page or posting
                  it to a feed generate file previews.</p>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">
                <samp class="parmname">Allow Recipient to Download as PDF</samp>
              </td>
              <td class="slds-cell-wrap">Lets recipients download a .pdf version of the file. This option is only
                available for Microsoft® PowerPoint, Word, and Excel files.</td>
            </tr>
          </tbody></table>
5. Select Notify Me of First View or Download if you want to receive an email the first time your recipient clicks the content-delivery URL.
6. If the content you are delivering is time-sensitive, select the Remove Access to Content on checkbox and enter an expiration date. By default, the expiration date is 90 days from the current date. After creating your content delivery, you can change the expiration date at any time on the delivery detail page.
7. Optionally, select Require a Password to Access Content. When you create the content delivery, you receive a password to include with the delivery URL that you send to your recipients. The password is available for the life of the delivery on the delivery detail page.
8. Optionally, use the lookup to associate your content delivery with a Salesforce record. The record you were viewing when you clicked **Deliver Content** is selected by default.
9. Click **Save & Next**. Your delivery is usually ready within a few moments, but you can click **Notify Me** to exit the content delivery wizard and be notified via email when your content delivery is ready.
10. If you did not exit the content delivery wizard, click **Preview** to verify that you are satisfied with the delivery.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_important.png)
    
    Important Formatting in the original file sometimes doesn’t display correctly in the online version. If you chose Allow Recipient to View in the Browser, preview your content delivery before sending its URL to your recipients. If you are not happy with the quality of the online version, click **Previous** and choose to make your content available in its original file format or a PDF only.
11. Copy and paste the delivery URL and, if applicable, its password into an email or instant message for delivery. The URL is available on the delivery detail page. For more information, see [Viewing and Editing Content Deliveries](https://help.salesforce.com/s/articleView?id=experience.content_delivery_view.htm&release=264.0.0&type=5 "On the Content Deliveries related list or the Content Deliveries list page, click the name of a content delivery to open the detail page.").

#### See Also

- [Share Files Via Link](https://help.salesforce.com/s/articleView?id=experience.collab_files_sharing_via_link.htm&release=264.0.0&type=5 "Creating a public link generates a URL that you can copy and share with anyone inside or outside your company. Control access to the file with a password, or set the link to expire.")