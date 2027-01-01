---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4b27f060358edd5864e32b3cd7eef2be312d1404e44e1b0abb92f9dec5e2fa9
title: Headers and Footers in Email Messages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_headers_footers.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_headers_footers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c48d66316262c603a1212ebae9ce9e4f2bf9ce39a30ea20cdbf8f5bf838b4108
description: Marketing Cloud Engagement can automatically add text and images to the beginning and end of your email messages to ensure compliance with CAN-SPAM regulations. You can set this information in Email Studio as part of the send classification, or you can customize how the headers and footers appear at an account level.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Headers and Footers in Email Messages

Marketing Cloud Engagement can automatically add text and images to the beginning and end of your email messages to ensure compliance with CAN-SPAM regulations. You can set this information in Email Studio as part of the send classification, or you can customize how the headers and footers appear at an account level.

Select whether email messages sent from this account include your choice of header and footer:

- System default header and footer
- Custom header and footer specifically for that account
- No header and footer at all

New customers with branded accounts use custom headers and footers without system default information. Existing customers can contact their relationship manager to configure the header and footer.

All emails must include this information, as represented by personalization strings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Element</td><td class="slds-cell-wrap" style="vertical-align:top;">Personalization String</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">A link to any available profile center</td><td class="slds-cell-wrap" style="vertical-align:top;">%%profile_center_url%%</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">A link to any available unsubscription service</td><td class="slds-cell-wrap" style="vertical-align:top;">%%unsub_center_url%%</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The name of your business</td><td class="slds-cell-wrap" style="vertical-align:top;">%%Member_Busname%%</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The physical street address of your business</td><td class="slds-cell-wrap" style="vertical-align:top;">%%Member_Addr%%</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The city location for your business</td><td class="slds-cell-wrap" style="vertical-align:top;">%%Member_City%%</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The state location for your business</td><td class="slds-cell-wrap" style="vertical-align:top;">%%Member_State%%</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The ZIP code for your business</td><td class="slds-cell-wrap" style="vertical-align:top;">%%Member_PostalCode%%</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The country location for your business</td><td class="slds-cell-wrap" style="vertical-align:top;">%%Member_Country%%</td></tr></tbody></table>

The standard headers and footers already include this information, and you can also add this information to any custom headers you choose to create. You must manually add this information to text-only email messages.

You can configure your account to ignore this validation. In Setup, go to **Email Optional Features**, and deselect **Unsubscribe Link Check**, **Physical Address Check**, and **Profile Link Check**. You remain responsible for including all legally required information in your email messages. You can also use personalization strings in your headers as necessary.

If you’re using Marketing Cloud Connect version 2, you can’t use the %%subscription\_center\_url%% personalization tag.

Using a custom version of header or footers overrides locale preferences for the default headers and footers.

For accounts using integrations, such as Microsoft Dynamics CRM, header and footers revert to system defaults when the integration is removed or upgraded. If you plan to update, upgrade, or remove an integration, copy header and footer code to replace later.

- **[Customize Header and Footer Code](https://help.salesforce.com/s/articleView?id=mktg.mc_es_implement_headers_footers.htm&release=264.0.0&type=5)**  
    Customize the header and footer code to use in the emails you create with Email Studio.

#### See Also

- [Enable Email Optional Features](https://help.salesforce.com/articleView?id=mktg.mc_es_email_optional_features.htm&language=en_US)