---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a17a5c5e6bd73019119af4533b3a72e9ff00dbbe642e45525a2615170d4b025
title: Add the Affinities Component to a Contacts or Leads Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_salesforce_sales_service_cloud_mgd_pkg_affinities_component_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_sales_service_cloud_mgd_pkg_affinities_component_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9f1fa587eb851a237117094e6f5e89a44edef5fb60ddc3524988b6be84487ca
description: Add the Affinities component to view affinity data from Marketing Cloud Personalization for a lead or contact.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Add the Affinities Component to a Contacts or Leads Page

Add the Affinities component to view affinity data from Marketing Cloud Personalization for a lead or contact.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Premium Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99823e54">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99823e54 ">To add the Affinities component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99823e54 ">A role with Administrator permissions</td>

          </tr>
        </tbody>
      </table>

Before adding the Affinities component, set up your environment as described in [Personalization for Sales and Service Cloud Integration Setup](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_sales_service_cloud_connector_prereqs.htm&release=264.0.0&type=5 "Before configuring Personalization experiences, make sure to set up your environment by completing these prerequisites in order.").

1. Next to Setup, click the **App Launcher**.
2. Select the Sales or Service app.
3. Open a **Contact** or **Lead** record.
4. Click the Setup icon and select **Edit Page**.
5. In the Components pane, in the Custom section, drag the Affinities component onto the page.
6. Select a unique User Identifier for identity lookup.
    
    For example, the Phone Number identity type is valid for both home and business phone number user identifiers.
7. Select the Personalization identity type that matches the lead or contact’s User Identifier.
    
    For example, if you select **Email** as the user identifier, select **Email Address** as the Personalization identity type.
8. Select the dataset and default catalog object type that you want to view.
    
    The dataset name includes the catalog object type in parentheses.
9. (Optional) Select the default settings for filters, such as Show By and Date Range.
10. (Optional) Select the catalog objects that you want to hide from the contact or lead’s view.
11. Click **Save**, and then click **Activate**.

For non-administrator users to view the Affinities component, enable access to the `InteractionStudioService` Apex class. For more information, see [Class Security](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_security.htm).

#### See Also

- [Identity Types and Attributes](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_identity_type_attributes.htm&release=264.0.0&type=5 "Personalization’s identity system uses deterministic matching to create a Unified Customer Profile for each of your customers. Specific identifiers, called identity types, determine how to process web events, API events, and channel events to identify users from various sources. Personalization includes several built-in identity types, such as email address and customer ID. If the built-in identity types don’t meet the needs of your organization, you can create additional identity types.")
- [Sales to Service Cloud Use Cases](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_use_case_sales_service.htm&language=en_US)