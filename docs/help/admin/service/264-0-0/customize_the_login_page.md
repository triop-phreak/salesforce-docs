---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90cb35ffde9210576863de67d9f50b0351ce6a48871e42f2bfc5c6da267bb121
title: Customize the Self-Service Portal Login Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/customize_the_login_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.customize_the_login_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4add7c2e402038fc91ff9e4279540dd1a238418666d94ac1e4ab572b866b2115
description: Customize the Self-Service login page to specify what users see when they’re prompted to sign in to your portal.
products:
  - Service Cloud
release: "264"
---
# Customize the Self-Service Portal Login Page

Customize the Self-Service login page to specify what users see when they’re prompted to sign in to your portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d26921e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26921e54 ">To modify Self-Service pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26921e54 ">
              <p>Manage Self-Service Portal </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note Starting with Spring ’12, the Self-Service portal isn’t available for new Salesforce orgs. Existing orgs continue to have access to the Self-Service portal.

1. From Setup, enter Self-Service Portal in the Quick Find box, then select **Settings**.
2. In the Portal Pages list, click **Edit** next to Login Page.
3. Check Show Message to display a custom message on the login page.
4. If you enabled a page message, enter it in the text box, using the format toolbar to change the size, color, or font. You can’t save any JavaScript as part of your custom code, and [can only use certain HTML elements and attributes](https://help.salesforce.com/s/articleView?id=service.css_supported_html.htm&release=264.0.0&type=5 "Use HTML to customize the page message on your Self-Service portal pages.").
    
    Optionally, select Show HTML to view and edit your page message in HTML.
5. Click **Save**.

#### See Also

- [Set Up Your Self-Service Portal](https://help.salesforce.com/s/articleView?id=service.customize_selfservice.htm&release=264.0.0&type=5 "Self-Service provides an online support channel for your customers, allowing them to resolve their inquiries without contacting a customer service rep.")
- [Customize Your Self-Service Pages](https://help.salesforce.com/s/articleView?id=service.customize_selfservicepages.htm&release=264.0.0&type=5 "Customize features and settings in the Self-Service Portal.")