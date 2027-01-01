---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b41cc27bfcaeefe6b9e5663a4dc48b8886fc608d17329011165eaa146a3e337e
title: Creating, Editing, and Deleting Records with Default Actions and sObject Mapping (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_creatingeditingand_deleting_records_with_default_actions_and_sobject_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_creatingeditingand_deleting_records_with_default_actions_and_sobject_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 975383215b2bedfc6ac78a63c1a60701679ee12798d3fae714967bff5964e590
description: For the managed package runtime, add sObject Mapping functionality by adding Remote Actions to the Edit Block for each option you want to make available to the User. These Remote actions will access Apex classes built for the Edit Block and the sObject Mapping tool. The Default Actions use the sObject mapping property to determine how the entries map to an sObject.
products:
  - Omnistudio
release: "264"
---
# Creating, Editing, and Deleting Records with Default Actions and sObject Mapping (Managed Package)

For the managed package runtime, add sObject Mapping functionality by adding Remote Actions to the Edit Block for each option you want to make available to the User. These Remote actions will access Apex classes built for the Edit Block and the sObject Mapping tool. The Default Actions use the sObject mapping property to determine how the entries map to an sObject.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

In the LWC Omniscript Designer, the SObject Mapping section does not work. To edit the SObject mapping, use the classic designer. Once the edits are complete, switch back to the LWC Omniscript Designer to test the mapping.

1. To allow a user to create new entries, edit entries, or delete entries:
    1. Add a **Remote Action** to the Edit Block.
    2. Configure the Edit Block using the Element naming convention, Class, and Method for each of these table entries:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d94802e80">
                      <p style="margin-bottom:0;">Element Name</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d94802e86">
                      <p style="margin-bottom:0;">Class</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d94802e92">
                      <p style="margin-bottom:0;">Method</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d94802e80 ">
                      <p style="margin-bottom:0;">(Edit Block Element Name)-New</p>
                    </td>

                    <td data-label="Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d94802e86 ">
                      <p style="margin-bottom:0;">DefaultOmniScriptEditBlock</p>
                    </td>

                    <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d94802e92 ">
                      <p style="margin-bottom:0;">new</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d94802e80 ">
                      <p style="margin-bottom:0;">(Edit Block Element Name)-Edit</p>
                    </td>

                    <td data-label="Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d94802e86 ">
                      <p style="margin-bottom:0;">DefaultOmniScriptEditBlock</p>
                    </td>

                    <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d94802e92 ">
                      <p style="margin-bottom:0;">edit</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d94802e80 ">
                      <p style="margin-bottom:0;">(Edit Block Element Name)-Delete</p>
                    </td>

                    <td data-label="Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d94802e86 ">
                      <p style="margin-bottom:0;">DefaultOmniScriptEditBlock</p>
                    </td>

                    <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d94802e92 ">
                      <p style="margin-bottom:0;">delete</p>
                    </td>

                  </tr>
                </tbody>
              </table>
2. Map the Edit Block entries to Salesforce objects by using the SOBJECT MAPPING property. Fields hidden from the user, such as an Id, remain available for mapping. To add mapping entries to the Edit Block:
    1. Click **SOBJECT MAPPING** to expand the section.
    2. Click Select Object and select a Salesforce object.
    3. Click **+Add Mapping**.
    4. In the Edit Block Element field, enter the name of an element that is in the Edit Block.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
        
        Note
        
        By default, new entries are added, and existing entries are updated. To create a new record instead of updating an existing one, check the **Duplicate Key** checkbox.
    5. In the sObject field, select an sObject field. The element will map to this field.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
        
        Note
        
        You must add a **Text Element** to store the **Id** of the record in the **Edit Block**. The element containing the **record Id** must map to the sObject's **Id** field in the **SOBJECT MAPPING** section. To **hide** the element from displaying in the UI, see [Using the Hide Property on Omniscript Components](https://help.salesforce.com/s/articleView?id=xcloud.os_hide_omniscript_elements.htm&release=264.0.0&type=5 "For the managed package runtime, hide elements and child elements using the Hide property.").