---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e54aff141e1ea19953c620f56efaf9232570a37416b84b6efe3e666cc0b1f29
title: Download a Sample Data Pack that Passes Data from an Omniscript to a Flexcard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_download_a_sample_datapack_that_passes_data_from_an_lwc_omniscript_to_a_flexcard_41870.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_download_a_sample_datapack_that_passes_data_from_an_lwc_omniscript_to_a_flexcard_41870.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90ff9c0f4d14cff2a0417dc7f53dc5773214014df91de9fa543c22ad7283f54d
description: Download a sample data pack that demonstrates how to pass data from an Omniscript to a Flexcard. Import the DataPack to your org.
release: "264"
---
# Download a Sample Data Pack that Passes Data from an Omniscript to a Flexcard

Download a sample data pack that demonstrates how to pass data from an Omniscript to a Flexcard. Import the DataPack to your org.

The sample DataPack demonstrates how to pass a recordId, a Parent object, and a set of records from the LWC Omniscript to the embedded Flexcards. After configuring and activating Flexcards and the Omniscript, view the Omniscript to see how four different Flexcards (embedded as Custom LWCs) pass data to the Omniscript.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22414e33">
              <p style="margin-bottom:0;">Component Included in DataPack</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22414e39">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Included in DataPack" class="slds-cell-wrap" style="vertical-align:top;" headers="d22414e33 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">demoPassDataParentAttributeFC</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22414e39 ">
              <p style="margin-bottom:0;">Flexcard displays Account data, whose SOQL Query data source uses the {Parent.Id} merge field to determine the contextId..</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Included in DataPack" class="slds-cell-wrap" style="vertical-align:top;" headers="d22414e33 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">demoPassDataRecordIdFC</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22414e39 ">
              <p style="margin-bottom:0;">Flexcard displays Account data, whose SOQL Query data source uses the {recordId} merge field to determine the contextId</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Included in DataPack" class="slds-cell-wrap" style="vertical-align:top;" headers="d22414e33 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">demoPassDataRecordIdDRFC</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22414e39 ">
              <p style="margin-bottom:0;">Flexcard displays Account Case data, whose Omnistudio Data Mapper data source uses the {recordId} merge field to determine the contextId.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Included in DataPack" class="slds-cell-wrap" style="vertical-align:top;" headers="d22414e33 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">demoPassDataParentDataRecordsFC</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22414e39 ">
              <p style="margin-bottom:0;">Flexcard displays a list of accounts as a data table. The data source is a basic SOQL Query.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Included in DataPack" class="slds-cell-wrap" style="vertical-align:top;" headers="d22414e33 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">demoPassDataLWCOStoFC</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22414e39 ">
              <p>LWC Omniscript with the following features:</p>
              <ul>
                <li>
                  <p>A Set Values Action with three element values: one that defines a ContextId; one that defines a Parent object; and one that displays a list of records.</p>
                </li>

                <li>
                  <p>A Step with 4 Custom LWC elements that display 4 Flexcards.</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Download the Omnistudio data pack: [demoPassDataLWCOStoFC-Omnistudio.json](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/3m000000nWuA/N2CqMfWEzvuDhIFGrkBKse4oN4hsKKW22PlSrAjKAXQ).
2. Import the data pack.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_important.png)
    
    Important
    
    Do not activate yet.
3. Open the **demoPassDataParentAttributeFC** Flexcard, click **Setup**, and update the Parent.Id under **Test Parameters** with the Id of an Account record in your org.
4. Open the **demoPassDataRecordIdDRFC** and **demoPassDataRecordIdFC** Flexcards, click **Setup**, and update the recordId under **Test Parameters** with the Id of an Account record in your org.
5. Open the demoPassDataLWCOStoFC Omniscript, click **SetValues1**, click **Properties**, and click **Edit Properties as JSON**. Replace the values of ContextId and parentObj:Id with an Ids of Account records in your org.
6. Activate all four Flexcards.
7. To Preview the Flexcards in the LWC Omniscript, activate the LWC Omniscript, and click Preview.

#### See Also

- [Embed Flexcards in an Omniscript](https://help.salesforce.com/s/articleView?id=xcloud.os_embed_flexcards_in_an_omniscript_24124.htm&release=264.0.0&type=5 "Embed a Flexcard Lightning Web Component in an Omniscript by using the Custom LWC element. Flexcards can receive data from the Omniscript and perform any action available in the Flexcard.")
- [Export and Import Flexcards](https://help.salesforce.com/s/articleView?id=xcloud.transfer_flexcards_and_sample_data_packs.htm&release=264.0.0&type=5 "Import or export Flexcards to use them in another org, such as when you create them in a sandbox or to use sample data packs that Salesforce provides. When exporting or importing data packs for Flexcards, if you encounter Apex limit errors such as heap or CPU limits, reduce the size of the data pack by unselecting dependencies during the export process. Additionally, break the data pack into multiple smaller data packs. As a best practice, we recommend including no more than 10 elements in each data pack.")