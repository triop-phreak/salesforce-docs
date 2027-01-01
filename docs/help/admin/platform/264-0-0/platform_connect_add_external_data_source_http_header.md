---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa83eee517ffdb9a98fc718eb43cb14a2d1ab8163af8a0b61f9e2dbd01dccbd7
title: Define Custom HTTP Headers for OData Connectors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_connect_add_external_data_source_http_header.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_connect_add_external_data_source_http_header.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea70afc54bb4a5da478ca18959ea24a107a51ea6bf0e073671e1a084a7e29018
description: Define and activate custom HTTP headers to pass more request information to the external data source for processing.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Define Custom HTTP Headers for OData Connectors

Define and activate custom HTTP headers to pass more request information to the external data source for processing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience (not for
              high-data-volume external objects)</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Developer</strong> Edition</p>
              <p style="margin-bottom:0;">Available for an extra
                cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and
                <strong>Unlimited</strong> Editions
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d132100e74">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d132100e74 ">To create and edit external data sources:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d132100e74 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Custom HTTP headers provide context information from Salesforce such as region, org details, or the role of the person viewing the external object. For each OData external data source, define up 10 HTTP headers to request or data. For example, to see who’s making a callout to the external data source, use a formula that resolves to the name of the user.

When naming the custom HTTP header, don’t override the following existing standard header names.

- Content-Type
- Accept
- maxVersionHeader
- versionHeader
- X-HTTP-METHOD
- Content-Length
- X-CSRF-Token (when CSRF-enabled)
- Prefer (when a trigger on the external object is enabled)
- Cookie

1. From Setup, enter External Data Sources in the Quick Find box, then select **External Data Sources**.
2. Click the name of an OData 2.0 or 4.0 data source.
3. In the External Custom HTTP Headers related list, click **New** to create a custom HTTP header or **Edit** to change an existing one.
4. Complete the fields.
    
     
    | Field | Description |
    | --- | --- |
    | Header Field Name | Enter a name that contains at least one alphanumeric character or underscore. It can also include: ! # $ % & ' \* + - . ^ \_ \` | ~ |
    | Header Field Value | Create a formula for the Header Field Value using the formula editor. The values in the formula must evaluate to a string. If the formula resolves to null and an empty string, the header isn’t sent. |
    | Active | To start using the header field right away, select the **Active** checkbox. |
    | Description | A text description of the header field’s purpose. |
    | Parent | The name of the entity that the custom HTTP header is related to. Using a named credential as the parent entity for the custom HTTP header isn’t supported. |
5. Click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note You can’t add or delete Custom HTTP headers that are included in a managed package. However, you can edit custom HTTP headers that are part of a managed package. The Header Name and Description fields are developer editable. The Active and Header Field Value fields are both subscriber and developer editable.