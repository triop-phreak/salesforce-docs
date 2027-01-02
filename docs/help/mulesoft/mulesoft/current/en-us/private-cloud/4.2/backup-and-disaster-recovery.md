---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 084b974d730a7ae2bfc09a494b9f0fd2347bc6b195d8c4a9b6f9af87cea337df
title: Configuring Backup and Restore for Anypoint Platform PCE
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/private-cloud/4.2/backup-and-disaster-recovery.md
canonical_url: https://docs.mulesoft.com/private-cloud/4.2/backup-and-disaster-recovery
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2911d24ea7269313c6eb673ddbd91fa3aa0f169e44a70e30ff6bb062778f6828
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "4.2"
latest: false
---
---
product: Anypoint Platform Private Cloud Edition
version: 4.2
---

# Configuring Backup and Restore for Anypoint Platform PCE

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) requires you to install, configure,
and manage an NFS server, ensuring frequent backups are configured and performed.

To preserve your data:

- Enable automatic backups to protect against system failures or operational issues.

- Schedule backups at least daily, or more frequently based on your needs.

- Store backups externally, outside the Anypoint Platform cluster.

The backup and restore process is controlled via Anypoint Platform PCE APIs.

## Create a Backup

To create a backup, run the following command:

`curl -k <platform-dns>/platform/backup-X POST -H 'Authorization: Bearer ${token}' -H 'Content-Type: application/json' -d '{"backup-file-name": "${backupFileName}.tar.gz"}'`

### Backup Content

<table><colgroup><col> <col></colgroup><thead><tr><th>Information</th><th>Included in Anypoint Platform PCE Backup</th></tr></thead><tbody><tr><td><p>Databases</p></td><td><p>Yes</p></td></tr><tr><td><p>Configurations</p></td><td><p>Yes</p></td></tr><tr><td><p>Secrets</p></td><td><p>Yes</p></td></tr><tr><td><p>Object Store</p></td><td><p>Yes</p></td></tr><tr><td><p>Disclaimer settings</p></td><td><p>Yes</p></td></tr><tr><td><p>SMTP settings</p></td><td><p>Yes</p></td></tr><tr><td><p>DNS settings</p></td><td><p>No</p></td></tr><tr><td><p>Platform certificate</p></td><td><p>No</p></td></tr><tr><td><p>NFS settings</p></td><td><p>No</p></td></tr><tr><td><p>NFS files</p></td><td><p>No</p></td></tr><tr><td><p>Drives</p></td><td><p>No</p></td></tr><tr><td><p>Runtimes*</p></td><td><p>No</p></td></tr><tr><td><p>Anypoint Monitoring metrics</p></td><td><p>No</p></td></tr></tbody></table>

\*Anypoint Platform PCE has information only about runtimes, such as their names and status.

## Perform a System Restore

Consider the following before you perform a system restore:

- Before running a restore, configure certain settings, such as NFS, certificates, and DNS because
  they are not included in the backup.

- Backups cannot be transferred between different versions of Anypoint Platform PCE; therefore, your
  new installation must match the version of your backup.

To perform the restore, run the following command:

`curl -k <platform-dns>/platform/restore-X POST -H 'Authorization: Bearer ${token}' -H 'Content-Type: application/json' -d '{"backup-file-name": "${backupFileName}.tar.gz"}`

The backup file is stored on the NFS storage.

## Create an InfluxDB Backup

To create an InfluxDB backup, run the this command:

`curl -k <platform-dns>/platform/amv/backup-X POST -H 'Authorization: Bearer ${token}' -H 'Content-Type: application/json' -d '{"backup-file-name": "${backupFileName}.tar.gz"}'`

## Perform an InfluxDB Restore

To perform an InfluxDB restore, run this command:

`curl -k <platform-dns>/platform/amv/restore-X POST -H 'Authorization: Bearer ${token}' -H 'Content-Type: application/json' -d '{"backup-file-name": "${backupFileName}.tar.gz"}'`

The backup file is stored on the NFS storage.

## See Also

- [Managing Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/4.2/operating-about)

- [Installing Anypoint Platform Private Cloud](https://docs.mulesoft.com/private-cloud/4.2/install-workflow)

- [Upgrade Anypoint Platform Private Cloud](https://docs.mulesoft.com/private-cloud/4.2/upgrade)
