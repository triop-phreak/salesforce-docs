---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b5e8fa2fcaf33e0239d8ff97809b66910313ead164da9e80ce0386a90f77124
title: Email Archiving
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_email_archiving.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_email_archiving.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23a5ae669acda4e6e7140d4943141a9eefa5afe14e782a5ee2f2ec6f62321bb9
description: To selectively extract a copy of an email message sent through Email Studio and store the copy on the account’s enhanced FTP site, archive the message. The output file format is EML and can be encrypted. To configure this feature, contact your account executive.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Email Archiving

To selectively extract a copy of an email message sent through Email Studio and store the copy on the account’s enhanced FTP site, archive the message. The output file format is EML and can be encrypted. To configure this feature, contact your account executive.

## Highlights

- Archiving for a particular send is enabled via a setting on the Send Classification. Archiving is available for both commercial and transactional sends.
- EML format is a text representation of the email that’s native to the MTA.
- EML files from completed sends are zipped up daily and placed on your enhanced FTP.
- A manifest is included with each zip file that contains an index of what is available in the zip file.
- The DEFLATE compression method is used to generate the zip file.
- Send speeds for archive emails are slower than emails that aren’t archived.
- Email Archiving isn’t a long-term storage solution. Files are deleted after 21 days.
- Messages sent with an attachment are archived with the attachment in the EML file.

## Exclusions

- Due to send speed impact, SLAs aren’t applicable to sends when using this option.

## Considerations

- Archived messages can contain personally identifiable information (PII). Consider not using this feature when using Tokenized Sending, Field Level Encryption, or data privacy.
- Archiving can be configured to convert EML files to HTML files, consider the following:
    - Message attachments aren’t available.
    - The full message header isn’t provided.
    - The text body is included as a comment.
- An option to search archives isn’t included with this offering. Use a third-party tool to index and access files after exporting.
- Images aren’t included in the archive file. The original image reference from the message is included.