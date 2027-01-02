---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e1c3589dd02b1dbdae045c71f0e28af461bd9c3fc6e49405af0c92e4e7a37c9e
title: Email Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/connector-email.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/connector-email
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3eadda5980bce611d7f0d0e4a87603873a199b3b708e9c3173ba24f09fd6487d
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Email Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Email sends and retrieves email messages over the standard email protocols.

Guide: [Email Connector User Guide](https://docs.mulesoft.com/email-connector/latest/)

## 1.8.0

**December 12, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Sending an email with a text or plain payload no longer fails with the <code>java.io.IOException: mark/reset</code> not supported error.</p></div></div></td><td><div><div><p>W-19105614</p></div></div></td></tr><tr><td><div><div><p>The On New Email - IMAP operation now correctly processes only un-read emails by default, rather than reading all existing emails from the starting point of the mailbox.</p></div></div></td><td><div><div><p>W-1638060</p></div></div></td></tr><tr><td><div><div><p>This release includes general security fixes.</p></div></div></td><td><div><div><p>w-20242890</p></div></div></td></tr></tbody></table>

## 1.7.7

**November 5, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>com.sun.mail:jakarta.mail</code> library is upgraded to version 1.6.8.</p></li><li><p>The <code>commons-io</code> library is upgraded to version 2.20.0.</p></li><li><p>The <code>commons-lang</code> library is upgraded to version 3.19.0.</p></li><li><p>The <code>org.jacoco:org.jacoco.core</code> library is upgraded to version 0.8.14.</p></li></ul></div></div></td><td><div><div><p>W-19898722</p></div></div></td></tr></tbody></table>

## 1.7.6

**May 15, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The <strong>Send</strong> operation now retains the message body when a reconnection is necessary.</p></td><td><p>W-15401123</p></td></tr></tbody></table>

## 1.7.5

**March 21, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The <strong>Send</strong> Email Connector operation successfully transforms <code>javax.activation.DataHandler</code> input when running on Java 17.</p></td><td><p>W-16844085</p></td></tr><tr><td><p>The <code>org.apache.commons:commons-io</code> library is upgraded to version 2.18.0.</p></td><td><p>W-16844085</p></td></tr></tbody></table>

## 1.7.4

**November 13, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The <code>org.apache.commons:commons-lang3</code> library is upgraded to version 3.17.0.</p></td><td><p>W-17090425</p></td></tr><tr><td><p>The <code>org.apache.commons:commons-io</code> library is upgraded to version 2.17.0.</p></td><td><p>W-17090425</p></td></tr></tbody></table>

## 1.7.3

**January 9, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 1.7.2

**April 18, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Send</strong> Email Connector operation now respects the order in which attachments are made.</p></div></div></td><td><div><div><p>W-12682674</p></div></div></td></tr></tbody></table>

## 1.7.1

**November 29, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>On New Email</strong> source no longer stops processing emails in a pool with a <code>BaseMailboxPollingSource</code> message.</p></div></div></td><td><div><div><p>W-11770310</p></div></div></td></tr></tbody></table>

## 1.7.0

**July 11, 2022**

### What’s New

- Email Connector now enables you to set the pagination offset and retrieve a certain record (or
  subset of records) within a particular page using the **Pagination offset** field both for
  **List - IMAP** and **List - POP3** operations.

- Email Connector now provides the **Count messages - IMAP** and **Count messages - POP3**
  operations, which get the total amount of messages in a specified mailbox folder.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

## 1.6.0

**March 14, 2022**

### What’s New

- Added new **Move to folder** operation for IMAP and IMAPS connection providers.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>8</p></td></tr></tbody></table>

## 1.5.2

**January 4, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>8</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Added exception handling on the IMAP polling process.</p></div></div></td><td><div><div><p>EMAILC-70</p></div></div></td></tr></tbody></table>

## 1.5.1

**November 19, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>8</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Fixed IMAP poll process because it stopped when <code>BaseMailboxPollingSource.getEmailContent</code> method threw an exception.</p></div></div></td><td><div><div><p>EMAILC-69</p></div></div></td></tr></tbody></table>

## 1.5.0

**November 17, 2021**

### What’s New

- Added a new system property called `parsing.text.attachment.as.body` that enables you to change
  the behavior for parsing attached text files when the file is the only content in the message. The
  possible values are:

  - `true` (default): Preserves the previous behavior and converts the text file attachment on the
    body message.

  - `false`: Adds the text file attachment to the attachment list in the payload.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>8</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Incomplete attachment parsing over non-multipart messages, for example, some messages had no body and only contained an attachment file.</p></div></div></td><td><div><div><p>EMAILC-67</p></div></div></td></tr><tr><td><div><div><p>The number of emails retrieved didn’t match the configured value page size and limit.</p></div></div></td><td><div><div><p>EMAILC-68</p></div></div></td></tr></tbody></table>

## 1.4.2

**July 21, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>8</p></td></tr></tbody></table>

### Features

None

### Fixed Issues

Fixed the treatment attachments to avoid missing attachments or their names (EMAILC-65)

## 1.4.1

**March 26, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>8</p></td></tr></tbody></table>

### Features

None

### Fixed Issues

Email Connector now treats attachments for which it couldn’t recognize their type as
mimeType=‘**/**’ instead of failing. (EMAILC-61)

## 1.4.0

**February 1, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>8</p></td></tr></tbody></table>

### Features

None

### Fixed Issues

Email Connector now throws the correct exception for errors when accessing folders
(EMAIL:ACCESING\_FOLDER). (EMAILC-55)

## 1.3.0

**October 19, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>8</p></td></tr></tbody></table>

### Features

The new **Enable Remote Search** parameter enables email search and filter for IMAP protocol
configurations at the server-side when a matcher is used with the `On New Email - IMAP` component.
Enabling the parameter decreases traffic by reducing the number of emails sent to the client-side
for processing, which reduces the amount of time and resources required to process polled emails.

### Fixed Issues

The IMAP protocol configurations are not applying filtering on the server-side, resulting in large
amount of emails downloaded from the server. (EMAILC-54)

## 1.2.1

**February 19, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>8</p></td></tr></tbody></table>

### Fixed Issues

- Fixed an issue when the connector retrieving an email overlapped attachments with the same name
  (MULE-17998)

## 1.2.0

**January 21, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>8</p></td></tr></tbody></table>

### Features

There is a new parameter called **Attachment Naming Strategy**, which enables you to set a strategy
for naming attachments when their filename is not present or when the attachment is in a nested
email. See the
[Email Connector documentation](https://docs.mulesoft.com/email-connector/latest/email-trigger#naming-strategy-for-attachments)
for further explanation and usage examples.

### Fixed Issues

When email attachment names were any type other than MIME, the attachment names were not recognized
and found. (MULE-17971)

## 1.1.9

**October 31, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>8</p></td></tr></tbody></table>

### Fixed Issues

- Fixed broken CID URLs for inline images. (MULE-17678)

## 1.1.7

**August 14, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>8</p></td></tr></tbody></table>

### Fixed Issues

- The issue where emails with multipart or alternative parts inside multipart or related parts
  failed to parse is fixed. (MULE-17318)

## 1.1.6

**June 28, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>8</p></td></tr></tbody></table>

### Fixed Issues

- Updated Java mail to Jakarta 1.6.3, Java activation to Jakarta 1.2.1, and the parent version to
  1.1.5 to be sure that the only transitive dependency is javax.activation 1.2.1. (MULE-17052)

## 1.1.5

**May 8, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>8</p></td></tr></tbody></table>

### Fixed Issues

- Email as attachment is not recognized by the Email connector. (MULE-16617)

## 1.1.4

**April 22, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>8</p></td></tr></tbody></table>

### Fixed Issues

- Fixed an issue that caused a 'NullPointerException' when polling a mailbox folder. (MULE-16746)

## 1.1.3

**February 8, 2019**

### Fixed Issues

- Fixed a bug that prevented the usage of email attachments if dispatched by an IMAP source.
  (MULE-16388)

- Email connector now requests a socket factory directly. (MULE-16190)

## 1.1.2

**November 1, 2018**

### Fixed Issues

- Email connector does not correctly communicate the structure of returned objects. (MULE-15921)

## 1.1.1

**October 22, 2018**

### Fixed Issues

- NoClassDefFoundError of Guava Class. (MULE-15883)

## 1.1.0

**October 10, 2018**

### Features

Added the capability to poll emails from a mailbox for all the unread emails in it, generating a new
message for each email that is found.

Added Value Provider support for email folders, to display the possible folder values for the
configured service.

### Fixed Issues

- Email doesn’t handle correctly multipart/alternative parts. (MULE-14157)

- Email Connector exports internal classes. (MULE-14454)

- Email connector does not work with the Gmail SSL port. (MULE-14673)

- Email connector "replyToAddresses" is not populated when sending an Email. (MULE-14965)

- Remove unnecessary String.toLowerCase calls (email). (MULE-15252)

- Upgrade javax.mail to javax.mail-api 1.6.2. (MULE-15331)

**May 2018**

## 1.0.2

**May 8, 2018**

### Fixed Issues

- Email connector "replyToAddresses" is not populated when sending an Email. (MULE-14965)

- Email connector does not work with Gmail SSL port. (MULE-14673)

- IMAP List operation not retrieving attachments. (MULE-14762)

## 1.0.1

**March 15, 2018**

### Fixed Issues

- Email connector doesn’t work with IMAP Gmail OOTB. (MULE-14606)

- Email Connector doesn’t communicate correctly if their output types fields can be null.
  (MULE-14701)

## 1.0.0

**January 19, 2018**

### Features

This release includes the following enhancements, changes, and fixes:

- Seamless UX between email protocols.

- Retrieving emails from POP3 and IMAP mailboxes.

- Retrieving, deleting, and storing emails from IMAP mailboxes.

- Sending emails over the SMTP protocol.

- Supporting secure connections for all protocols over Transport Layer Security (TLS).

### Upgrade Requirements

Mule 4.1

### Fixed Issues

- Email connector pop3 does not delete all emails with deleteAfterRetrieve. (MULE-13101)

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
