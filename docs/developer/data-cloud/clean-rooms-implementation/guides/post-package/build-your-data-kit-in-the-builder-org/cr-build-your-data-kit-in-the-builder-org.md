---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e5f8b437cfa002fd356a867246158ed55b7199258e57645e09d03e0e07fef17
title: Build Your Data Kit in the Builder Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/clean-rooms-implementation/guides/post-package/build-your-data-kit-in-the-builder-org/cr-build-your-data-kit-in-the-builder-org.md
canonical_url: https://developer.salesforce.com/docs/data/clean-rooms-implementation/guide/cr-build-your-data-kit-in-the-builder-org.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c57654db155172c691d643a7d56f1e0afffc6160fc91555b30ecb4fb895a69c
products:
  - Data 360
---
# Build Your Data Kit in the Builder Org

Create the clean room package and add it to a standard data kit in the builder org. The data kit is the unit that you package and distribute.

**REQUIRED EDITIONS**

Available in: Enterprise Edition. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5).

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To build your data kit: | System Administrator or Data Cloud Architect Permission Set |

## Configure the Clean Room Package

Create a Data Collaboration Package, and select the platform that hosts your clean room.

1. In the builder org, go to Data Cloud Setup, Clean Rooms, and then Clean Room Packages.
2. Select **New**.
3. Select **Data Collaboration Package**.
4. Enter the package name, company name, and logo URL.
5. Select **Salesforce Data Cloud** or **AWS** as the platform.
6. Select **Next**.
7. Continue with the instructions for your platform.

## Enter Salesforce Data 360 Collaboration Org and JSON Details

Enter your collaboration org and custom-template information on the Clean Room Package page.

**note:** Skip this task if you use AWS Clean Rooms.

1. Enter the collaboration org values that you recorded in the environment tracker.

   | **Field** | **Value to enter** |
   | --- | --- |
   | Org ID | Home Org ID |
   | Offcore Tenant ID | Tenant Endpoint |
   | My Domain URL | Current My Domain URL, including https:// |

2. If you use a custom template, upload the JSON template file. Use the [Custom Collaboration Template Sample JSON](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_custom_collab_template_json.htm&language=en_US&type=5) to configure and validate the file.
3. Select **Save**.

## Enter AWS Account and JSON Details

Enter the AWS account, supported regions, and template file on the Clean Room Package page.

**note:** If you use Salesforce Data 360, skip this task.

1. Enter the AWS account ID.
2. Select the AWS regions that you support. Cross-region support is available.
3. Upload the JSON template file.
4. Select **Save**.

## Build the Data Kit

Create a standard data kit, add the clean room package, and save its publishing sequence.

1. Go to Data Cloud Setup, Developer Tools, and then Data Kits.
2. Select **New**.
3. Set Data Kit Type to **Standard**.
4. Enter a descriptive data kit Name that identifies your company and use case. Customers see this name.
5. Select **Save**. The API name populates automatically.
6. In the new data kit, scroll to Clean Room Packages (CRP), and select **Add**.
7. Select the clean room package that you created, and select **Save**.
8. Open the Publishing Sequence tab. Confirm that one line item appears.
9. Select **Edit Sequence**, and then select **Save** without making changes. This step saves the publishing sequence that the deployment reads.
10. After the page refreshes, confirm that the clean room package still appears in the publishing sequence.

**warning:** Don't skip the publishing sequence edit-and-save step. Deployment fails if you skip it.

You're done when the data kit lists the clean room package and the Publishing Sequence tab shows one saved line item.
