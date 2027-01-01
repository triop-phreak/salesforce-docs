---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71e1e3d98210028684912c7ccc4938bd34bd3e59577c8c895731be6b1b259caa
title: Find External Activation Platform Segments in Cloud File Storage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_package_external_activation_platform_find_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_package_external_activation_platform_find_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12bea617876cb001f546eb2f8982aff7b76c0999599dac895035327cc6971fc4
description: After admins install your external activation platform, you can receive segments to Cloud File Storage (Amazon S3). For each activation target, you receive a success file, metadata file, and activation output files once a day for each identifier type when the output is grouped by user identifiers (PER_USER). Because files arrive only once a day, there’s a delay between Data 360 customers updating segments and those changes arriving to S3.
products:
  - Data 360
release: "264"
---
# Find External Activation Platform Segments in Cloud File Storage

After admins install your external activation platform, you can receive segments to Cloud File Storage (Amazon S3). For each activation target, you receive a success file, metadata file, and activation output files once a day for each identifier type when the output is grouped by user identifiers (PER\_USER). Because files arrive only once a day, there’s a delay between Data 360 customers updating segments and those changes arriving to S3.

1. Log in to Cloud File Storage.
2. Go to the bucket that you provided in the Bucket Name field when you created your external activation platform.
3. Go to s3://{Bucket-Name}/{Date}/{Account-ID}/{Activation-Run-ID}/type={ID-Type}/.
    
    Segments publish every 24 hours as multiple CSV, NDJSON, or Parquet files. Multiple partial files are delivered for each identifier type when the output is grouped by user identifiers (PER\_USER), and each partial file is an individually compressed GZIP file. When the activation output is grouped by segments (PER\_SEGMENT), the refresh schedule is tied to the segment publish schedule.

- **[External Activation Platform Files in Cloud File Storage](https://help.salesforce.com/s/articleView?id=data.c360_a_package_external_activation_platform_find_metadata_reference.htm&release=264.0.0&type=5)**  
    Learn more about the files delivered to Amazon S3 for your external activation platform.