---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1289d7cd325b2b31dd08b34ff9fe485a1d3a9e530054d8f4fd9f60a4d060715
title: Data Access and Export for Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_portability_marketing.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_portability_marketing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfe7841d4792dab8975d9db8e8320eb0a25770abfee7a85fd8beca7070d61ae3
description: When your customers request it, prepare and pack up the data you’ve received from them to work toward complying with various data protection and privacy regulations. We give you examples of common customer requests and things to consider. That way, you can determine how best to work toward complying with the regulations that apply to your company.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Data Access and Export for Marketing Cloud Engagement

When your customers request it, prepare and pack up the data you’ve received from them to work toward complying with various data protection and privacy regulations. We give you examples of common customer requests and things to consider. That way, you can determine how best to work toward complying with the regulations that apply to your company.

Some laws require you and your company to let customers take their data with them. We’ve listed a few of the obligations that are important to many companies collecting and processing their customers’ data.If you have customers or users who want to take the data that you’ve received from them, review this common request.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15881e41">Common Customer Request</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15881e44">Actions to Consider</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15881e47">Things to Consider</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d15881e41 ">Which tools do I use to export data from Marketing Cloud Engagement to respond to
            a contact’s data portability request?</td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d15881e44 ">
            <ul>
              <li>Use the <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_re_contact_data_portability.htm&amp;type=5&amp;language=en_US" target="_blank">Contact Data Portability report</a> to create a report containing subscriber
                data related to a single contact.</li>

              <li>Use <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_as_extract_types_reference.htm&amp;type=5&amp;language=en_US" target="_blank">data extracts</a> in your marketing account. This material
                includes only data from Email Studio.</li>

              <li>If you need more help, request a copy of information regarding specific contacts
                by contacting your account executive.</li>

              <li>To export data from Audience Studio, use <a href="https://konsole.zendesk.com/hc/en-us/articles/360000500234" target="_blank">these tools</a>.</li>

            </ul>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d15881e47 ">
            <ul>
              <li>Use the appropriate data extracts to create static CSV files containing contact
                information on your FTP server or via download. You can then open and filter these
                files to produce the appropriate contact information.</li>

              <li>If you need a custom extract or report to comply with specific regulations, such
                as GDPR, specify that need when you request the service. You are responsible for
                maintaining regulatory compliance for the data in your account.</li>

              <li>Marketing Cloud Engagement reports and extracts do not process or extract
                information from deleted or restricted contacts.</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

- General Data Protection Regulation (GDPR), European Union
- Customer Contracts

Data protection and privacy compliance can require you to encrypt all data during transit. We recommend taking these steps to ensure compliance.

- To help ensure TLS compliance, use the latest version of your browser and HTTPS addresses to connect to Marketing Cloud Engagement.
- Use OAuth [access token](https://developer.salesforce.com/docs/atlas.en-us.noversion.mc-getting-started.meta/mc-getting-started/get-access-token.htm) authentication for REST and SOAP API calls.
- Follow our [API security best practices](https://developer.salesforce.com/docs/atlas.en-us.noversion.mc-apis.meta/mc-apis/api-security.htm).
- Use [SSL certificates](https://help.salesforce.com/articleView?id=000232477&type=1&language=en_US) for all landing pages.

#### See Also

- [Deliverable Name: DMP Documentation Portal](https://konsole.zendesk.com/hc/en-us/sections/360000109694)
- [Marketing Cloud Engagement Data Protection and Privacy Tools](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_data_protection_privacy.htm&type=5&language=en_US)