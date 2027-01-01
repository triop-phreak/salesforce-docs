---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ed8bd9a370282754e0cc33310b3e2288f366044a7a684cf4042d3ae9e052f50
title: Create a Clean Room Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crc_create_clean_room_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crc_create_clean_room_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2faf733c1f2335c815d1dc960f423a55984e1a88afc939b8ec6881d5adb32dea
description: Create a clean room package containing the collaboration templates for consumers to start collaborations with your company. Post it to the Data 360 Collaboration Network (DCN) so consumers can download it.
products:
  - Data 360
release: "264"
---
# Create a Clean Room Package

Create a clean room package containing the collaboration templates for consumers to start collaborations with your company. Post it to the Data 360 Collaboration Network (DCN) so consumers can download it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d219399e38">Available in: Developer Edition</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d219399e38 ">&nbsp;</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d219399e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d219399e65 ">To create a clean room package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d219399e65 ">Data Cloud Architect permission set</td>

          </tr>
        </tbody>
      </table>

Creating the package is one task in the process of posting a clean room package to DCN. For the end-to-end process, see [Post a Clean Room Package to Data 360 Collaboration Network](https://developer.salesforce.com/docs/data/clean-rooms-implementation/guide/cr-post-clean-room-package.html).

**Choose a Package Type**

The package type determines which clean room platform and collaboration template you can use. Select the type that matches what you want your consumers to do.

- **Data Collaboration Package:** Use this type for segment overlap, activation, and other custom use cases where both parties analyze joined datasets to derive insights while keeping raw data private.
- **Identity Boost Package:** Use this type to enrich a consumer's dataset with more contact attributes and improve activation match rates.

This table shows the clean room platform and collaboration template that each package type supports.

  
| Package Type | Clean Room Platform | Collaboration Template |
| --- | --- | --- |
| Data Collaboration Package | Salesforce Data 360 | Salesforce-provided or custom |
| Data Collaboration Package | AWS Clean Rooms | Custom |
| Identity Boost Package | Salesforce Data 360 | Custom |

**Before You Begin**

Complete these tasks:

- [Plan your collaboration template](https://developer.salesforce.com/docs/data/clean-rooms-implementation/guide/cr-plan-your-collaboration-template.html).
- [Set up your environments](https://developer.salesforce.com/docs/data/clean-rooms-implementation/guide/cr-set-up-your-environments.html) to get the orgs for building, packaging, and testing.
- [Set up developer tooling](https://developer.salesforce.com/docs/data/clean-rooms-implementation/guide/cr-set-up-developer-tooling.html) to register your namespace, set up Dev Hub, and install the Salesforce CLI.

1. In Data Cloud Setup, in the Quick Find box, enter Clean Room Collaboration, and then select **Clean Room Packages**.
2. Click **New**.
3. Select the package type: **Data Collaboration Package** or **Identity Boost Package**.
4. In the **Create a Clean Room Package** window, enter the package details.
    1. Enter a descriptive name to identify your package, such as your company name and use case.
    2. Select the Clean Room Platform: **Salesforce Data Cloud** or **AWS Clean Rooms**. Data 360 sets the Source Data Platform by default. For an Identity Boost Package, the default is Snowflake.
    3. For Provider Name, enter your company name.
    4. Enter a URL for your company logo.
    5. Click **Next**.
5. Enter the platform details.
    
    - If you selected Salesforce Data Cloud as the Clean Room Platform, enter the Org ID, Offcore Tenant ID, and Domain URL that you gathered.
    - If you selected AWS Clean Rooms as the Clean Room Platform, enter your AWS Account ID, and then select the Supported Regions for the clean room package.
6. Select the collaboration template.
    1. If you're creating a Data Collaboration Package on Salesforce Data Cloud, select the collaboration template type. If you choose Salesforce-provided collaboration templates, select the use case.
    2. To use a custom collaboration template, create one by using one of these methods.
        
        - Generate the template with Einstein generative AI. This method is optional and requires an additional license.
        - Download and edit the sample template. Click **Download Customizable Template**, and enter the required values in the sample template. A custom collaboration template can include multiple use cases and multiple queries for each use case. See [Custom Collaboration Template Sample JSON](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_custom_collab_template_json.htm&language=en_US&type=5).
    3. Upload the JSON file. The supported use cases appear.
7. Add an optional description.
8. Click **Create**.

Data 360 creates the package. To create another package with similar values, clone the package and make changes, as required.

To make the package publicly available, post it to DCN. Add the package to a data kit, create a managed package, test it, and submit it for DCN security assessment. See [Build Your Data Kit in the Builder Org](https://developer.salesforce.com/docs/data/clean-rooms-implementation/guide/cr-build-your-data-kit-in-the-builder-org.html).

To distribute your clean room package to specific collaborators, add the data kit to an unmanaged package instead.

See Also: [Add a Data Kit to a Package](https://help.salesforce.com/s/articleView?id=data.c360_a_publish_package_kit.htm&type=5&language=en_US)