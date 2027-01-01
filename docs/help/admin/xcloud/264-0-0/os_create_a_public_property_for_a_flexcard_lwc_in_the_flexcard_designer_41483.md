---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b3412238c2076cce13363af0d91ab60b2db38ecc2d5416c250189887c6b06b5
title: Create a Public Property for a Flexcard LWC in the Flexcard Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_public_property_for_a_flexcard_lwc_in_the_flexcard_designer_41483.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_public_property_for_a_flexcard_lwc_in_the_flexcard_designer_41483.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d2275b8b454313ac75067d0109fb51253d275af59c8f662419b9d757b0e0914
description: In the Flexcard Designer, define an attribute that creates a public property whose value is set in the Lightning App Builder and Experience Builder. Call the attribute within the Flexcard as a session variable ({Session.AttName}) where merge fields are supported, such as in a Text element and a data source parameter.
release: "264"
---
# Create a Public Property for a Flexcard LWC in the Flexcard Designer

In the Flexcard Designer, define an attribute that creates a public property whose value is set in the Lightning App Builder and Experience Builder. Call the attribute within the Flexcard as a session variable (`{Session.AttName}`) where merge fields are supported, such as in a Text element and a data source parameter.

For example, enable an admin to limit the number of records displayed on a Flexcard on a record page. Enter the session variable in a SOQL query, such as where Limit = {Session.RecordLimit}.

Public properties are published to the configuration file that defines the metadata values for your Flexcard LWC. See `targetConfig` > `property` in [Configuration File Tags](https://developer.salesforce.com/docs/component-library/documentation/lwc/lwc.reference_configuration_tags). Additional metadata values are configurable in the Designer with the Publish Options feature when your card is active. See [Publish a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_activateconfigureand_publish_flexcards_24744.htm&release=264.0.0&type=5 "Define metadata values, such as where your Flexcard is visible, and update the component SVG icon for your Flexcard before publishing your component to a Lightning or Experience page. For example, to view your Flexcard on an Experience site you can enable Community Page under Targets in Publish Options.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77375e67">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d77375e67 ">
              <p style="margin-bottom:0;">Available beginning Winter '22.</p>
            </td>

          </tr>
        </tbody>
      </table>

One public property you can define is the Flexcard's ContextId. See [Access the ContextId of a Flexcard on an Experience Site](https://help.salesforce.com/s/articleView?id=xcloud.os_access_the_contextid_of_a_flexcard_on_an_experience_site_42057.htm&release=264.0.0&type=5 "Most Flexcards use a ContextId, represented by the {recordId} context variable in an Input Map, to retrieve data from an Apex Remote, Omnistudio Data Mapper, or Integration Procedure data source. For a Flexcard to use the {recordId} context variable on an Experience site, you must add and configure a RecordId property. Add this property to your Flexcard's configuration, then configure the property on the Experience page.").

1. In the Flexcard Designer, select **Setup** to open the Setup panel.
2. Click **\+ Add New** next to **Exposed Attributes**, and enter the values for the following properties:
    
    - **Attribute**: The name of the attribute in PascalCase, such as RecordLimit.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_important.png)
        
        Important
        
        The generated API name is cfPropName. From a Custom LWC or an Omniscript, reference the property name in kebab case, such as cf-record-limit.
    - **Type**: Select the type of property from the dropdown:
        
        - Select **String** to display a text field whose value must be text.
        - Select **Boolean** to display a checkbox that evaluates to true when checked and false when not checked.
        - Select **Number** to display a text field whose value must be a number.
    - **Targets**: Select one or more page types for which this property is visible.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
        
        Note
        
        To view the property in an Experience Builder site, select **lightningCommunity\_\_Default**.
    - **Label:** Enter the property label, such as Record Limit.
    - (Optional) **Value**: Enter a default value.
3. Click **Save**.
4. To call the attribute as a session variable within the Flexcard, use the `{Session}` merge field. For example, if your **Attribute** name is RecordLimit, enter {Session.RecordLimit}.
    
    Use {Session.RecordLimit} in fields where merge fields are supported. Examples are a Text element, a data source's test and input parameters, and a Field element's Output property.
5. **Activate** your Flexcard.
6. To configure where your Flexcard can be published, such as a Lightning page or an Experience Builder site, see [Define Metadata Values from the Flexcard Designer](https://help.salesforce.com/s/articleView?id=xcloud.os_define_metadata_values_from_the_flexcard_designer_24983.htm&release=264.0.0&type=5 "Define the metadata values for the generated Flexcard LWC from the Flexcard Designer. When your Flexcard is active, use the Publish Options feature to configure API Version, Targets, Description, and other metadata values from a GUI or code editor.").
7. To add your active Flexcard to a Lightning or Experience page, see [Activate and Publish a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_activateconfigureand_publish_flexcards_24744.htm&release=264.0.0&type=5 "After you confirm that the Flexcard is ready, activate it. After activation, add the Flexcard to a Lightning page or to a page in an Experience Builder site.").
8. To configure the public property in the Lightning App Builder or Experience Builder, update the value of the property in the Builder's properties panel.
    
    ![FlexCard Experience Builder Properties Panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/flexcardexperiencebuilderproperties_panel.png)
    
    ![FlexCard Lightning App Builder Properties Panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/flexcardlightningappbuilder_propertiespanel.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note
    
    Beginning Summer '22, if you add a standard Flexcard component to a Lightning or Experience page, enter the public property as a JSON key/value pair in **Exposed Variables**. For example, if the Label of your exposed attribute is RecordLimit, enter {"RecordLimit": 20}. To configure multiple variables, enter a comma-separated list of key/value pairs, such as {"RecordLimit": 20, "Greeting": "Hello"}.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/standard_flexcard_component_exposed_variables_property.png)