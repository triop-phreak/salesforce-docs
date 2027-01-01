---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13550cf521cc766bbf4a3c92b9d4a1e3d51d04eff0473a72496ed6a8c01987cc
title: Enabling Public Solutions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/customize_publicsolutions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.customize_publicsolutions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5179cc9ee1e82adc3270faed499b20ceff332a420603ac6ecdba98bd0773544
description: Using the Solutions tab, your customer support team can create solutions that people outside of your organization may find helpful. Using HTML code supplied by Salesforce, and with the help of your website administrator, you can add a search box and button to your website that allows your customers to search for solutions. This functionality is known as Public Solutions.
products:
  - Service Cloud
release: "264"
---
# Enabling Public Solutions

Using the Solutions tab, your customer support team can create solutions that people outside of your organization may find helpful. Using HTML code supplied by Salesforce, and with the help of your website administrator, you can add a search box and button to your website that allows your customers to search for solutions. This functionality is known as Public Solutions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d42013e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42013e55 ">To enable web access to solutions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42013e55 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Public solutions are different from the Self-Service portal because users are not required to log in, and they can only search for solutions, not submit cases.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note Starting with Spring ’12, the Self-Service portal isn’t available for new Salesforce orgs. Existing orgs continue to have access to the Self-Service portal.

With public solutions, your customers can find answers to frequently asked questions without having to call your customer support center. All solutions with a Status of Reviewed and the Visible in Public Knowledge Base field checked will be available as public solutions, including any solution attachments.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note

- The search box and button are displayed in a frame; your website must support frames in order for the solution search feature to work.
- Suggested solutions don’t display Salesforce Knowledge articles.

1. From Setup, enter Public Solutions in the Quick Find box, then select **Public Solutions**.
2. Click **Edit**.
3. Check Public Solutions Enabled.
4. If your organization uses solution categories, check Enable Solution Browsing to allow customers to browse solutions by category. Solution categories cannot be translated into other languages for public solutions.
5. If solution category browsing is enabled, select the Top-Level Category accessible by customers in public solutions. Customers can view all solutions in this category and its subcategories if they are marked Visible in Public Knowledge Base. Leave Top-Level Category blank if you want customers to view all solutions in all categories when they are visible as public solutions.
6. If desired, you can change the appearance of the frame on your website by specifying the Maximum Page Width and Minimum Page Height.
7. Provide the URL of your CSS page in Style Sheet URL. The CSS file does not have to exist yet; you can download a sample file as a starting point later, or use your own file.
8. You can change the word or phrase that is used to describe solutions in the frame in Alternative Term. Provide singular and plural versions of the term.
9. Click **Save**.
10. If desired, click **Download Sample CSS File** to get the Salesforce style sheet.
11. Click **Generate HTML**.
12. Copy the resulting HTML code and click **Finished.**
13. Send the HTML (and the CSS file, if you downloaded it) to your website administrator.