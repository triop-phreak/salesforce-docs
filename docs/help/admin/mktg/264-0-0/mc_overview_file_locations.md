---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a8f07a1b7071badea6f1f04f212e6ef34cb55e13fd62f76f8e893812d923699
title: Authorizing File Locations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_file_locations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_file_locations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e611f3b1edfee9be684463e4221a7b64502879ed7ef8ba2bbacad8841472a159
description: A file transfer location is an external public cloud file storage location or FTP site used to transfer files to or from Marketing Cloud Engagement. For example, to import encrypted files from an Amazon Simple Storage Service (S3) bucket, you set up an Amazon S3 file location. The location settings give authorization details to access the files in your bucket.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Authorizing File Locations

A file transfer location is an external public cloud file storage location or FTP site used to transfer files to or from Marketing Cloud Engagement. For example, to import encrypted files from an Amazon Simple Storage Service (S3) bucket, you set up an Amazon S3 file location. The location settings give authorization details to access the files in your bucket.

Here are the supported file location types.

 
| Location Type | Description |
| --- | --- |
| Amazon S3, Google Cloud Storage, or Microsoft Azure Blob Storage | Transfer files directly to or from your external cloud storage location. Direct transfer can be faster than Enhanced FTP and offers more granular control over file and folder permissions. |
| Marketing Cloud Engagement Enhanced FTP Site | Transfer files to or from the default Import and Export directories or any other subfolder of the Enhanced FTP. |
| Marketing Cloud Engagement Safehouse | Decrypt or encrypt files before import or extract without exposing these files to the Enhanced FTP directories. Only authenticated users can access the Safehouse, which resides on highly redundant, highly available central storage servers. |
| External FTP, SFTP, or FTPS | Transfer files from your own FTP, SFTP, or FTPS site. |
| Salesforce Objects and Reports | Import Salesforce objects or reports into a data extension. |

- **[Set Up an Amazon Simple Storage Service File Location](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_set_up_amazon_s3_location.htm&release=264.0.0&type=5)**  
    Import and export files with Amazon Simple Storage Service (S3). Transferring files from Amazon S3 is faster than transferring them from the Enhanced FTP server that’s built in to Marketing Cloud Engagement. You can fine-tune access to buckets and folders, and manage data access with an AWS Access Key or IAM role.
- **[Set Up a Google Cloud Storage File Location in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_set_up_google_cloud_location.htm&release=264.0.0&type=5)**  
    Import and export files with Google Cloud Storage. Directly transferring files from Google Cloud Storage is faster than transferring them from the Enhanced FTP server that’s built in to Marketing Cloud Engagement.
- **[Set Up a Microsoft Azure Blob Storage File Location in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_set_up_microsoft_azure_location.htm&release=264.0.0&type=5)**  
    Transferring files directly from Microsoft Azure is faster than transferring files from the Enhanced FTP server that’s built in to Marketing Cloud Engagement. You can grant Marketing Cloud Engagement access to your cloud storage through Microsoft Azure Directory or Shared Access Signatures.
- **[Set Up an Enhanced FTP or Safehouse File Location](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_create_file_transfer_location.htm&release=264.0.0&type=5)**  
    Transfer files to and from Marketing Cloud Engagement using a file location with Enhanced FTP. Available locations are the import directory, export directory, a subfolder, or the Safehouse. Files stored in Enhanced FTP and the Safehouse are available for 21 days and then deleted.
- **[Perform a File Transfer to a Safehouse Location](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_perform_file_transfer_to_safehouse_location.htm&release=264.0.0&type=5)**  
    When you import an encrypted file with your Marketing Cloud Engagement safehouse location set as the default location, follow these steps to perform an encrypted file transfer
- **[Set Up an External FTP File Location with Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_set_up_external_ftp_location.htm&release=264.0.0&type=5)**  
    Transfer files with an external FTP, SFTP, or FTPS site using a file location. The file location contains the site URL, port, and login details that Marketing Cloud Engagement uses to access your site.

#### See Also

- [How to Use the File Transfer Activity in Automation Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_as_using_the_file_transfer_activity.htm&language=en_US)
- [Import File Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_as_use_an_import_activity.htm&language=en_US)
- [_Knowledge Article:_ Create a Marketing Cloud Import Interaction for Salesforce Objects and Reports](https://help.salesforce.com/articleView?id=000316824&type=1&language=en_US)