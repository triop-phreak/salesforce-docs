---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7629b1a73d1069ebbb7a30496d6866b5b45204207741c73289b25a3733d0e109
title: Create a Public Property for a Flexcard LWC in the Flexcard Designer (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_public_property_for_a_flexcard_lwc_in_the_flexcard_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_public_property_for_a_flexcard_lwc_in_the_flexcard_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a9de304e823af4c5b222d2aa63079b3136d613e6c5371872f964d20a09bd1f9
description: For the managed package runtime, in the Flexcard Designer, define an attribute that creates a public property whose value is set in the Lighting App Builder and Experience Builder. Call the attribute within the Flexcard as a session variable ({Session.AttName}) where merge fields are supported, such as in a Text element and a data source parameter.
products:
  - Omnistudio
release: "264"
---
# Create a Public Property for a Flexcard LWC in the Flexcard Designer (Managed Package)

For the managed package runtime, in the Flexcard Designer, define an attribute that creates a public property whose value is set in the Lighting App Builder and Experience Builder. Call the attribute within the Flexcard as a session variable (`{Session.AttName}`) where merge fields are supported, such as in a Text element and a data source parameter.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For example, enable an admin to limit the number of records displayed on a Flexcard on a record page. Enter the session variable in a SOQL query, such as where Limit = {Session.RecordLimit}.

Public properties are published to the configuration file that defines the metadata values for your Flexcard LWC. Additional metadata values are configurable in the Designer with the Publish Options feature when your card is active.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67246e58">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d67246e58 ">
              <p style="margin-bottom:0;">Available beginning Winter '22.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Flexcard Designer, select **Setup** to open the Setup panel.
2. Click **\+ Add New** next to **Exposed Attributes**, and enter the values for the following properties:
    
    - **Attribute**: The name of the attribute in PascalCase, such as RecordLimit.
        
        The generated API name is cfPropName. From a Custom LWC or an Omniscript, reference the property name in kebab case, such as cf-record-limit.
    - **Type**: Select the type of property from the dropdown:
        
        - Select **String** to display a text field whose value must be text.
        - Select **Boolean** to display a checkbox that evaluates to true when checked and false when not checked.
        - Select **Number** to display a text field whose value must be a number.
    - **Targets**: Select one or more page types for which this property is visible.
        
        To view the property in an Experience Builder site, select **lightningCommunity\_\_Default**.
    - **Label:** Enter the property label, such as Record Limit.
    - (Optional) **Value**: Enter a default value.
3. Click **Save**.
4. To call the attribute as a session variable within the Flexcard, use the `{Session}` merge field. For example, if your **Attribute** name is RecordLimit, enter {Session.RecordLimit}. Use {Session.RecordLimit} in fields where merge fields are supported, such as in a Text element, a data source's test and input parameters, and a Field element's Output property.
5. **Activate** your Flexcard.
6. Configure where your Flexcard can be published, such as a Lightning page or an Experience Builder site.
7. Add your active Flexcard to a Lightning or Experience page.
8. To configure the public property in the Lightning App Builder or Experience Builder, update the value of the property in the Builder's properties panel.
    
    ![FlexCard Experience Builder Properties Panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcardexperiencebuilderproperties_panel.png)
    
    ![FlexCard Lightning App Builder Properties Panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcardlightningappbuilder_propertiespanel.png)