---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09536eb05b517634f27a5794985fdbbc35bc174efa4687d3f50e0b06c206a9ca
title: Configure and Use Link Fields in Location or Subscriber Tables (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_and_use_hyperlink_fields_in_location_or_subscriber_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_and_use_hyperlink_fields_in_location_or_subscriber_tables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab37835d2005453a5c72f946a334c583ce7c041c7aea060d2b710d728c49f2f8
description: To help users go directly to relevant internal or external pages from within the Location or Subscriber tables in Enterprise Sales Management, add columns to the tables that show clickable URLs. The configuration involves creating a custom URL field and adding it to the relevant integration procedure, with a specific step name that varies for Classic and Guided journeys.
products:
  - Communications
release: "264"
---
# Configure and Use Link Fields in Location or Subscriber Tables (Managed Package)

To help users go directly to relevant internal or external pages from within the Location or Subscriber tables in Enterprise Sales Management, add columns to the tables that show clickable URLs. The configuration involves creating a custom URL field and adding it to the relevant integration procedure, with a specific step name that varies for Classic and Guided journeys.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115464e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115464e81 ">To configure Location and Subscriber tables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115464e81 ">Communications Cloud Admin</td>

          </tr>
        </tbody>
      </table>

1. Create the custom URL field to store your URLs.
    
    See [Create a Custom URL Field for Quote Member (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_custom_url_field_for_quote_member.htm&release=264.0.0&type=5 "To store and display clickable links in Location or Subscriber tables within Enterprise Sales Management, create a custom field of the URL data type on the Quote Member object.").
2. Add the custom ink field to the relevant integration procedure so that the field appears in the table.
    
    See [Add a Link Field to Integration Procedure for Location or Subscriber Tables (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_add_a_hyperlink_field_to_an_integration_procedure_for_location_or_subscriber_tables.htm&release=264.0.0&type=5 "Configure the relevant integration procedure to include your custom URL field, enabling the field to appear as a clickable link in the Location or Subscriber tables within Enterprise Sales Management.").
3. To enable populating the link field via CSV uploads, configure the appropriate field set.
    
    See [Configure CSV Upload for Custom Link Fields (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_configure_csv_upload_for_custom_hyperlink_fields.htm&release=264.0.0&type=5 "Enable the population of custom link fields in quote member records via CSV file upload by adding the field to the relevant field set.").
4. Populate the link fields considering these data entry and usage details.
    
    - When you add records (via inline editing or CSV upload), enter the complete URL into your custom link field for the link to function correctly. Including the protocol (for example, https://) is recommended.
    - After you save the field, it shows the URL as a clickable link in the table.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_important.png)
    
    Important You can't edit the URL by clicking the link within the table. To update a URL entered via inline editing, delete the member record and add it again with the correct URL.

- **[Create a Custom URL Field for Quote Member (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_custom_url_field_for_quote_member.htm&release=264.0.0&type=5)**  
    To store and display clickable links in Location or Subscriber tables within Enterprise Sales Management, create a custom field of the URL data type on the Quote Member object.
- **[Add a Link Field to Integration Procedure for Location or Subscriber Tables (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_add_a_hyperlink_field_to_an_integration_procedure_for_location_or_subscriber_tables.htm&release=264.0.0&type=5)**  
    Configure the relevant integration procedure to include your custom URL field, enabling the field to appear as a clickable link in the Location or Subscriber tables within Enterprise Sales Management.
- **[Configure CSV Upload for Custom Link Fields (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_configure_csv_upload_for_custom_hyperlink_fields.htm&release=264.0.0&type=5)**  
    Enable the population of custom link fields in quote member records via CSV file upload by adding the field to the relevant field set.