---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e45771f7b1225677d0a969935aa9a502c9ed39cf0f6e8e0e90215857a13b837a
title: Create Your Custom Page Header and Footer Sections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/create_your_custom_page_header_and_footer_sections.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.create_your_custom_page_header_and_footer_sections.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 286755babf232717d79ebeb33619540d013412bb8f80eea4e07d4617444251c1
description: Apply your company’s branding to every page in your Self-Service portal by customizing your page headers and footers. Your portal page headers and footers can contain a company logo, your company messaging, or your company’s colors.
products:
  - Service Cloud
release: "264"
---
# Create Your Custom Page Header and Footer Sections

Apply your company’s branding to every page in your Self-Service portal by customizing your page headers and footers. Your portal page headers and footers can contain a company logo, your company messaging, or your company’s colors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d8517e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8517e54 ">To set up the Self-Service portal:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8517e54 ">Manage Self-Service Portal</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8517e54 ">To modify Self-Service pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8517e54 ">
              <p>Manage Self-Service Portal </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note Starting with Spring ’12, the Self-Service portal isn’t available for new Salesforce orgs. Existing orgs continue to have access to the Self-Service portal.

1. From Setup, enter Self-Service Portal in the Quick Find box, then select **Settings**.
2. Click **Edit** next to the Page Header or Page Footer listed in the Portal Page Sections.
3. Check Show Header or Show Footer to display a header or footer on your portal pages.
4. Check Show Header Separator or Show Footer Separatorto include a line separating the header or footer from your body pages.
5. Optionally, enter a page message, and use the format toolbar to format it.
    
    Select Show HTML to view and edit your page message in HTML.You can’t save any JavaScript as part of your custom code, and can only use certain HTML elements and attributes.
6. Click **Save**.

#### See Also

- [Set Up Your Self-Service Portal](https://help.salesforce.com/s/articleView?id=service.customize_selfservice.htm&release=264.0.0&type=5 "Self-Service provides an online support channel for your customers, allowing them to resolve their inquiries without contacting a customer service rep.")
- [Customize Your Self-Service Pages](https://help.salesforce.com/s/articleView?id=service.customize_selfservicepages.htm&release=264.0.0&type=5 "Customize features and settings in the Self-Service Portal.")
- [Customize the Self-Service Style Sheet](https://help.salesforce.com/s/articleView?id=service.customize_the_style_sheet.htm&release=264.0.0&type=5 "Select a predefined color theme, or download a sample Self-Service color theme so you can customize it.")
- [Self-Service Page Attributes](https://help.salesforce.com/s/articleView?id=service.self-service_page_attributes.htm&release=264.0.0&type=5 "You can modify certain Self-Service attributes with the point-and-click editor.")