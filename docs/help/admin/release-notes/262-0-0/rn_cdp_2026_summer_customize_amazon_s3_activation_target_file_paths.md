---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 920bbd7ca274139c898761d4e1d0aac96ef0d0fa173b6615ee9a1e4c62ef10dd
title: Customize Amazon S3 Activation Target File Paths and File Names for Seamless Integrations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_customize_amazon_s3_activation_target_file_paths.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_customize_amazon_s3_activation_target_file_paths.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e935d196deea9a36ec4ffff3e9fd5fc7f24b014e53cadcb5d602570e9612b96e
description: Gain control over how your segment data is delivered to Amazon S3. With the new recommended Amazon S3 activation target, you can customize file names, define specific folder paths, and manage connections centrally with global authentication using IDP based authentication. The new Amazon S3 activation target supports segment activations, but doesn’t support Batch DMO or API activations.
products:
  - Cross Cloud
release: "262"
---
# Customize Amazon S3 Activation Target File Paths and File Names for Seamless Integrations

Gain control over how your segment data is delivered to Amazon S3. With the new recommended Amazon S3 activation target, you can customize file names, define specific folder paths, and manage connections centrally with global authentication using IDP based authentication. The new Amazon S3 activation target supports segment activations, but doesn’t support Batch DMO or API activations.

**Where:** This change applies to Data 360 in Developer, Enterprise, Performance, and Unlimited editions. Not available in Government Cloud.

**When:** This feature is available starting in May 2026.

**Why:** Managing Amazon S3 activations is now more efficient and secure:

- Set up Amazon S3 target connections once and reuse them across multiple activation targets, simplifying access key and secret key rotation.
- Activate segments to a single common folder or define custom child directories to better suit downstream systems, instead of using fixed folder structures.
- Take control of your data exports with support for the Parquet format, custom delimiters for CSV files, specific file naming conventions, and limit configurations such as maximum records per file or maximum file size.
- Use Identity Provider (IdP)-based authentication for global S3 connectivity in addition to standard access keys.

#### See Also

- [_Salesforce Help_: Create a File Storage Activation Target](https://help.salesforce.com/s/articleView?id=data.c360_a_create_cloud_file_storage_activation_target.htm&language=en_US)