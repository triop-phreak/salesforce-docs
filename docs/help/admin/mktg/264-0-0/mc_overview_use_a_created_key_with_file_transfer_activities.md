---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 678d214abe0750736c824b1bc15d5bae77926368972e281e6502f5af1e878620
title: Use a Created Key with File Transfer Activities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_use_a_created_key_with_file_transfer_activities.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_use_a_created_key_with_file_transfer_activities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69ce241ee43a72e1f6685bcdca9c38e5ce34438a672c398d2fff0d4cf799e9b5
description: You can configure your file transfer activities in Automation Studio to use either a generated encryption key or an RSA private key you create and supply to Marketing Cloud Engagement. Use this key as part of the process to decrypt a file from an Engagement FTP site and save the contents to a safehouse location. This activity prepares the data for a file import activity. You can also use the key as part of the process to encrypt a file from a safehouse location and save that data to an Engagement file location. That data is saved in preparation for secure data export.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Use a Created Key with File Transfer Activities

You can configure your file transfer activities in Automation Studio to use either a generated encryption key or an RSA private key you create and supply to Marketing Cloud Engagement. Use this key as part of the process to decrypt a file from an Engagement FTP site and save the contents to a safehouse location. This activity prepares the data for a file import activity. You can also use the key as part of the process to encrypt a file from a safehouse location and save that data to an Engagement file location. That data is saved in preparation for secure data export.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note Supported Gpg4win version: 2.3

PGP or GPG decryption and encryption are supported. You can use several different software suites to generate an unsigned 4096-bit RSA Key Pair in the .ASC file format. After you generate the public and private key pair, follow these steps to [upload the appropriate key to Key Management](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_create_a_key.htm&language=en_US). After creating the key, choose the appropriate key from the dropdown when creating the File Transfer activity.

## Decrypt Files Uploaded to Engagement

Upload the RSA Private Key to Marketing Cloud Engagement Key Management. Use the corresponding public key to encrypt the file with PGP or GPG encryption before uploading the .pgp or .gpg file to Engagement SFTP servers or a file location. Create a File Transfer Activity in Automation Studio, select **Manage File**, select **Decrypt File**, and choose the appropriate key from the dropdown on the file transfer activity creation screen.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note Your key and your file transfer activity must be in the same business unit. To use the same key in more than one business unit, upload it separately to each one.

## Encrypt Files Transferred from Safehouse to SFTP

Upload the RSA Public Key to Marketing Cloud Engagement Key Management. Create a File Transfer Activity in Automation Studio, select **Move a File from Safehouse**, then select **Encrypt File** and either the GPG or PGP option. Select your public key and continue with the activity creation process. After downloading the file with an SFTP client, use the corresponding private key to decrypt the encrypted file.

## Key Rotation

We recommend rotating your keys regularly. Add a filename prefix or suffix to indicate the key used for encryption or decryption. Use a file pattern definition with the file trigger for the Automation and File Transfer activity to select the appropriate key for decryption.