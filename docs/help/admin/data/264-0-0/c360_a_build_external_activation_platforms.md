---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bd249f6549888910da995fcf8778846578bff740a51ded8cb820cce3decdbc5
title: External Activation Platforms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_build_external_activation_platforms.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_build_external_activation_platforms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5b1176d6dbc1c61bd6b8f08cdd9f8b5017b307b17cb3c1d839fa01bc3d19f97
description: Create and package an External Activation Platform to determine file formatting, required data details, or where to publish the files during activation. Share your package on AppExchange or provide the package URL generated in Package Manager for Data 360 admins to install.
products:
  - Data 360
release: "264"
---
# External Activation Platforms

Create and package an External Activation Platform to determine file formatting, required data details, or where to publish the files during activation. Share your package on AppExchange or provide the package URL generated in Package Manager for Data 360 admins to install.

- **[ISV Ecosystem Activation Using the Activation Toolkit](https://help.salesforce.com/s/articleView?id=data.c360_a_activation_toolkit.htm&release=264.0.0&type=5)**  
    The Data 360 Activation Toolkit allows Independent Software Vendors (ISV) to build activation platforms on AppExchange. These platforms let subscriber organizations ‌install and use ISV activation services. It lets them to match Data 360 data with destination data payloads and use advanced features like multi-key matching, contact point filtering, and supporting additional DMOs in Activation Membership.
- **[Create an External Activation Platform Using the Manual Workflow](https://help.salesforce.com/s/articleView?id=data.c360_a_external_activation_platform_schedule.htm&release=264.0.0&type=5)**  
    Create an external activation platform in a Data 360 Developer Edition org to help you reach your customers on your platform.
- **[Create Custom Metadata for Your External Activation Platform](https://help.salesforce.com/s/articleView?id=data.c360_a_external_activation_platform_custom_metadata.htm&release=264.0.0&type=5)**  
    Create custom metadata for your external activation platform before you can package your platform for use by Data 360 admins. This applies only to platforms created using the manual workflow.
- **[Package Your External Activation Platform for Distribution with Package Manager](https://help.salesforce.com/s/articleView?id=data.c360_a_package_external_activation_platform_distribution.htm&release=264.0.0&type=5)**  
    After you created your External Activation Platform and custom metadata, use Package Manager to package and distribute your External Activation Platform to Data 360 Admins. A managed package is recommended because you can provide updates to admins when anything changes with the package. Only managed packages can be distributed through AppExchange.
- **[Find External Activation Platform Segments in Cloud File Storage](https://help.salesforce.com/s/articleView?id=data.c360_a_package_external_activation_platform_find_metadata.htm&release=264.0.0&type=5)**  
    After admins install your external activation platform, you can receive segments to Cloud File Storage (Amazon S3). For each activation target, you receive a success file, metadata file, and activation output files once a day for each identifier type when the output is grouped by user identifiers (PER\_USER). Because files arrive only once a day, there’s a delay between Data 360 customers updating segments and those changes arriving to S3.