---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 128cc9190da7390b5003f64c1651a305d348535ae4d74b542a6449d9bcf098d3
title: Attach a Completed Form PDF to an Application Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_save_omniscript_as_pdf.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_save_omniscript_as_pdf.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f10499ea3282872ea027e423669cba493d94731a1e5a4f205c218b5654439d02
description: Allow reviewers to see completed forms as a PDF attached to a business license application or other record in Public Sector.
products:
  - Public Sector
release: "264"
---
# Attach a Completed Form PDF to an Application Record

Allow reviewers to see completed forms as a PDF attached to a business license application or other record in Public Sector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d97117e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97117e63 ">To create Omniscript forms:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97117e63 ">OmniStudio Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97117e63 ">To create Omnistudio Data Mappers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97117e63 ">OmniStudio Admin</td>

          </tr>
        </tbody>
      </table>

To attach a completed Omniscript form as a PDF to a record in Public Sector, first create a Data Mapper to transform and map the Omniscript data to PDF. Then, add the PDF Action to your Omniscript to create the PDF and attach it to a record.

1. In the Omnistudio app, select **Omnistudio Data Mappers** from the app navigation menu and then click **New**.
2. Enter these details.
    1. For Data Mapper Interface Name, enter Create PDF from Application.
    2. For Interface Type, select **Transform**.
    3. For Input Type, select **JSON**.
    4. For Output Type, select **PDF**.
3. Click **Save**, and then select the **Transforms** tab.
4. (Optional) Expand the **Input JSON** panel and paste your Omniscript JSON. To copy the JSON, go to the Omniscript form and click **Preview**. On the Data JSON tab, click ![A clipboard icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/os_copy_icon.png).
5. Click **Quick Match**.
6. Map input JSON nodes to output PDF fields.
    
    Omnistudio saves your work automatically.
    
    When you're done, tell your Omniscript form to create a PDF using the Data Mapper.
7. Select **Omniscripts** from the app navigation menu and select an inactive Omniscript application form from the list view.
8. From the Build panel, drag **PDF Action** to the bottom of the Omniscript canvas.
9. In the properties panel, for Attachment Parent Id, enter the ID of the object associated with the application form. For example, enter the object ID for business license applications.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
    
    Note Every Salesforce object has a three-character ID. To determine the ID of an object, open a record and look in the browser's URL field. After the object name parameter is an 18-character string that represents the record ID. The first three characters of the string are the object ID. For example, the URL https://\[domain\]/lightning/r/BusinessLicenseApplication/0f0RN000000004IYAQ/view shows that the object ID for business license applications is 0f0.
10. Under Send Transformations, for Pre-Transformation Data Mapper Interface, select your **Create PDF from Application** Data Mapper.

Omnistudio saves the Omniscript automatically.

#### See Also

- [Create an Omnistudio Data Mapper Interface to Map Omniscript Data to a PDF](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_dataraptor_interface_to_map_omniscript_data_to_a_pdf_23241.htm&type=5&language=en_US)
- [Map Omniscript Fields to a PDF](https://help.salesforce.com/s/articleView?id=xcloud.os_map_omniscript_fields_to_a_pdf_23284.htm&type=5&language=en_US)
- [Add a PDF Action to an Omniscript](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_pdf_action_to_an_omniscript_23325.htm&type=5&language=en_US)