---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a44d9c8d92719284649a8fab2e17a94520ed049226807a7ad0a33d9f2ec81a3b
title: Customize the Self-Service Style Sheet
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/customize_the_style_sheet.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.customize_the_style_sheet.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0e48a7ce82e33a78ed83b0cc239d3ee76171cc5295c92786d97f37601e1a5dd
description: Select a predefined color theme, or download a sample Self-Service color theme so you can customize it.
products:
  - Service Cloud
release: "264"
---
# Customize the Self-Service Style Sheet

Select a predefined color theme, or download a sample Self-Service color theme so you can customize it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d27054e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27054e54 ">To set up the Self-Service portal:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27054e54 ">Manage Self-Service Portal</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27054e54 ">To modify Self-Service pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27054e54 ">
              <p>Manage Self-Service Portal </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note Starting with Spring ’12, the Self-Service portal isn’t available for new Salesforce orgs. Existing orgs continue to have access to the Self-Service portal.

This color theme allows you to incorporate your organization’s branding into your Self-Service portal. To customize the Self-Service color theme using a point-and-click editor, see [Customizing Your Self-Service Fonts and Colors](https://help.salesforce.com/s/articleView?id=service.css_editor.htm&release=264.0.0&type=5 "You can customize the fonts and colors of the Self-Service portal to reflect your company’s branding.").

1. From Setup, enter Self-Service Portal in the Quick Find box, then select **Settings**.
2. Click **Self-Service Setup**.
3. Click the **View Color Theme Options** link in the page settings section.
4. Find a set of fonts and colors you like and click **Download This Color Theme**. To use a predefined color theme without customizing it, click **Select This Color Theme**.
5. Save the color theme you downloaded and give it to your webmaster if it needs more customization. The downloaded color theme is a CSS style sheet that your webmaster can edit.
6. Store the downloaded style sheet in a publicly accessible location and enter the URL for your style sheet in the Style Sheet URL field.
7. Click **Save**.

#### See Also

- [Set Up Your Self-Service Portal](https://help.salesforce.com/s/articleView?id=service.customize_selfservice.htm&release=264.0.0&type=5 "Self-Service provides an online support channel for your customers, allowing them to resolve their inquiries without contacting a customer service rep.")