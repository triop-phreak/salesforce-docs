---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89a20b2250bfae28ab61ac180d96b2b29211fc19ac6b93422562459f75cdcb0f
title: Configure and Use Identity Verification in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_configure_use_identity_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_configure_use_identity_verification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3cc51ebc3d50293f8703e77c5b755be9c35a7c2997904dc8cde75c0bc071bae
description: Use a flow to verify a constituent's identity before sharing private information over the phone or through another engagement channel.
products:
  - Public Sector
release: "264"
---
# Configure and Use Identity Verification in Public Sector

Use a flow to verify a constituent's identity before sharing private information over the phone or through another engagement channel.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d92368e61">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92368e61 ">To set up Identity Verification flows:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92368e61 ">Customize Application AND Industry Service Excellence </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92368e61 ">To use Identity Verification flows:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92368e61 ">Industry Service Excellence</td>

        </tr>
      </tbody>
    </table>

Before sharing benefit details or other sensitive and private information with a constituent, make sure that Public Sector representatives confirm who they're talking to. With Identity Verification, use a flow to verify the identity of individuals who initiate an engagement in person, though a phone call, over Open CTI, or by using a messaging session. Agents can even verify the identity of an authorized representative, such as a constituent's spouse or legal guardian.

By default, agents can verify a constituent or their representative’s account name, birth date, phone number, and postal code. You can also customize identity verification flows with your own processes and questions. Add the flow to engagement interaction or voice call record pages, or to the utility bar of one of the Public Sector Lightning apps, so agents can start it easily from wherever they're working. Every verification generates an engagement interaction record, which is used to create an audit trail.

#### See Also

- [Identity Verification](https://help.salesforce.com/s/articleView?id=ind.fsc_identity_verification.htm&type=5&language=en_US)
- [Service Cloud Channels](https://help.salesforce.com/s/articleView?id=service.support_channels.htm&type=5&language=en_US)
- [Create and Customize Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US)
- [Add a Utility Bar to Lightning Apps](https://help.salesforce.com/s/articleView?id=platform.apps_lightning_utilities.htm&type=5&language=en_US)