---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b5d86ff4574120858b2b334862645e735767f32eb8b2c658327164f3e228960
title: Set Up Data Processing Engines to Create Records in Bulk
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_veh_csv_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_veh_csv_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03ef1305898f510c6830bedde0484fc31f8f5e19f380ea906a1003d9881d974d
description: Configure your org with the required licenses, assign permission sets to users and set up Data Cloud to use Data Processing Engines to create product, asset, vehicle, and vehicle definition records in bulk.
products:
  - Automotive
release: "264"
---
# Set Up Data Processing Engines to Create Records in Bulk

Configure your org with the required licenses, assign permission sets to users and set up Data Cloud to use Data Processing Engines to create product, asset, vehicle, and vehicle definition records in bulk.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Make sure your org is provisioned with these licenses.

- Developer Edition - 1 or Enterprise Edition -1
- GenieDataPlatformStarter
- CSVImportLicenseAddOn

1. Assign permission set licenses.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Select a user.
    3. In the Permission Set Assignments related list, click **Edit Assignments**.
    4. Under Available Permission Sets, select **Data Cloud Admin and Advanced CSV Data Import** permission sets, and then click **Add**.
    5. Save your changes.
2. [Set Up and Turn On Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5&language=en_US).
3. Clone the Data Processing Engines.
    1. From Setup, enter Data Processing Engine in the Quick Find box, then select **Data Processing Engine**.
    2. In the list view, from the drop-down menu of the Add Products and Vehicle Definitions definition, select **Save As**.
    3. Enter a name for the definition.
        
        The API Name field is automatically populated.
    4. Save your changes.
    5. Activate your Data Processing Engine definition.
    6. Repeat the same for the Add Assets and Vehicles Data Processing Engine.
4. Import CSV files.
    1. From App Launcher, search for and select **CSV File Import**.
    2. From the dropdown, select **Import Using DPE Template**.
    3. Upload your CSV file.
    4. Select the Data Processing Engine Definition as required.
        
        - Add Products and Vehicle Definitions: Create Product and Vehicle Definition records in bulk.
        - Add Assets and Vehicles: Create Assets and Vehicles records in bulk.