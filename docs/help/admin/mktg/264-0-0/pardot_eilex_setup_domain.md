---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a135cbe2eff9c598d3c98667b5c177d2a5c137e4c56c40b8ee1c2d3b3ccbc98
title: Create a Domain for Enhanced Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_eilex_setup_domain.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_eilex_setup_domain.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e47444012bf22e1b5fb248d73242701f6d6270c463d8ebc2e5e542986435c95
description: Stored images used for your emails are associated with a domain you manage. Enhanced email requires a domain that’s configured using a content delivery network (CDN) over HTTPS. Select any verified domain that meets that criteria.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create a Domain for Enhanced Email

Stored images used for your emails are associated with a domain you manage. Enhanced email requires a domain that’s configured using a content delivery network (CDN) over HTTPS. Select any verified domain that meets that criteria.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>any Account Engagement Edition</span> with Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33003e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33003e69 ">To add or edit a domain:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33003e69 ">Manage Custom Domains</td>

          </tr>
        </tbody>
      </table>

You have three choices when selecting a domain.

- Your Salesforce My Domain. With My Domain, you can include your company name in your URL. See [My Domain](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_overview.htm&language=en_US).
- An existing custom domain that you already own and that uses a content delivery network (CDN) over HTTPS. See [Custom Domains](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt.htm&language=en_US).
- A new domain that you purchase and configure from a domain registrar that you choose.

To verify the domain you choose to use for enhanced email, complete these steps.

1. Review the [considerations](https://help.salesforce.com/s/articleView?id=platform.community_builder_cdn_considerations.htm&language=en_US) for the Salesforce CDN.
2. Complete the [prerequisites](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt_prereqs.htm&language=en_US) for a custom domain and the [prerequisites for the Salesforce CDN](https://help.salesforce.com/s/articleView?id=platform.community_builder_cdn_prerequisites.htm&language=en_US).
3. [Set up a custom domain](https://help.salesforce.com/s/articleView?id=platform.community_builder_cdn.htm&language=en_US) that uses the Salesforce CDN.