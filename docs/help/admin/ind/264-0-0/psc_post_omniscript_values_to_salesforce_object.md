---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5be505f6d9597f239980deb44d3aa534472e3811de4729e6a93d1ec97b5df24
title: Save Form Data to an Application Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_post_omniscript_values_to_salesforce_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_post_omniscript_values_to_salesforce_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa3f7626ee35d24563bc068da201cf84b0658c2d380fd9ba43a245e4217c44bd
description: Create Omnistudio Data Mappers to save data from completed Omniscript forms to a business license application or other record in Public Sector.
products:
  - Public Sector
release: "264"
---
# Save Form Data to an Application Record

Create Omnistudio Data Mappers to save data from completed Omniscript forms to a business license application or other record in Public Sector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14428e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14428e63 ">To create Omniscript forms:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14428e63 ">OmniStudio Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14428e63 ">To create Omnistudio Data Mappers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14428e63 ">OmniStudio Admin</td>

          </tr>
        </tbody>
      </table>

Map the data submitted in Omniscript application forms to Salesforce objects such as Business License Application or Individual Application. Then you can use business automation, approval processes, Business Rules Engine, Decision Explainer, and other features in Public Sector to review and approve them.

To save data from submitted Omniscript forms to Salesforce objects, first create a load Data Mapper to update the relevant objects with the data. Then, add a Data Mapper Post Action to your Omniscript form to write the data to the objects using the load Data Mapper.

1. In the Omnistudio app, select **Omnistudio Data Mappers** from the app navigation menu and then click **New**.
2. Enter these details.
    1. For Data Mapper Interface Name, enter Save to Business License Applications.
    2. For Interface Type, select **Load**.
    3. For Input Type, select **JSON**.
    4. For Output Type, select **sObject**.
3. Click **Save**, and then click **Add Object**.
4. Select **BusinessLicenseApplication**.
5. Click **Fields**.
6. (Optional) Paste your Omniscript JSON into the Input JSON panel. To copy the JSON, go to the Omniscript form and click **Preview**. On the Data JSON tab, click ![A clipboard icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/os_copy_icon.png).
7. On the BusinessLicenseApplication tab, click ![A plus sign icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/os_plus_icon.png).
8. Map input JSON paths from the Omniscript to the domain object (Business License Application) fields.
    
    Omnistudio saves your work automatically.
    
    When you’re done, tell your Omniscript form to update the business license applications using a Data Mapper Post Action element.
9. Select **Omniscripts** from the app navigation menu and then select an inactive Omniscript application form from the list view.
10. From the Build panel, drag the **Data Mapper Post Action** element to the bottom of the Omniscript canvas.
11. In the properties panel, for Data Mapper Interface, select **Save to Business License Applications**.

#### See Also

- [Omnistudio Data Mapper Load](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_load_overview_47045.htm&type=5&language=en_US)
- [Write Data to Objects With an Omnistudio Data Mapper Post Action](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_data_mapper_action_elements.htm&type=5&language=en_US)