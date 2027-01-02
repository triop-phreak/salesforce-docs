---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 027c8ae4a982cf030efe42810285b7a7e0a7d8d908e0970136f0c8e36763620a
title: Configuring Backup and Restore for Anypoint Platform PCE
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/private-cloud/latest/backup-and-disaster-recovery.md
canonical_url: https://docs.mulesoft.com/private-cloud/latest/backup-and-disaster-recovery
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e19dec245c93ceaf48363f6c4ecad3abf2001f371ba12bf941ae8b08a0aa9098
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "4.3"
latest: true
---
---
product: Anypoint Platform Private Cloud Edition
version: 4.3
is-latest-version: true
---

# Configuring Backup and Restore for Anypoint Platform PCE

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) stores backup archives on the
platform shared filesystem. Depending on the storage mode you selected at installation, this is
either an NFS server (NFS mode) or a dynamically provisioned volume from your RWX-capable
`StorageClass` (StorageClass mode, Anypoint Platform PCE 4.3.0 and later). Make sure that the
storage backing your shared filesystem is highly available and that frequent backups are configured
and performed.

> [!IMPORTANT] In StorageClass mode, use a `StorageClass` with `reclaimPolicy: Retain` for the
> backup-restore volume so that deleting the `PersistentVolumeClaim` does not destroy historical
> data.

To preserve your data:

- Enable automatic backups to protect against system failures or operational issues.

- Schedule backups at least daily, or more frequently based on your needs.

- Store backups externally, outside the Anypoint Platform cluster.

The backup and restore process is controlled via Anypoint Platform PCE APIs.

## Create a Backup

To create a backup, run the following command:

`curl -k <platform-dns>/platform/backup-X POST -H 'Authorization: Bearer ${token}' -H 'Content-Type: application/json' -d '{"backup-file-name": "${backupFileName}.tar.gz"}'`

### Backup Content

<table><colgroup><col> <col></colgroup><thead><tr><th>Information</th><th>Included in Anypoint Platform PCE Backup</th></tr></thead><tbody><tr><td><p>Databases</p></td><td><p>Yes</p></td></tr><tr><td><p>Configurations</p></td><td><p>Yes</p></td></tr><tr><td><p>Secrets</p></td><td><p>Yes</p></td></tr><tr><td><p>Object Store</p></td><td><p>Yes</p></td></tr><tr><td><p>Disclaimer settings</p></td><td><p>Yes</p></td></tr><tr><td><p>SMTP settings</p></td><td><p>Yes</p></td></tr><tr><td><p>DNS settings</p></td><td><p>No</p></td></tr><tr><td><p>Platform certificate</p></td><td><p>No</p></td></tr><tr><td><p>Shared filesystem settings (NFS or StorageClass)</p></td><td><p>No</p></td></tr><tr><td><p>Shared filesystem contents</p></td><td><p>No</p></td></tr><tr><td><p>Drives</p></td><td><p>No</p></td></tr><tr><td><p>Runtimes*</p></td><td><p>No</p></td></tr><tr><td><p>Anypoint Monitoring metrics</p></td><td><p>No</p></td></tr></tbody></table>

\*Anypoint Platform PCE has information only about runtimes, such as their names and status.

## Perform a System Restore

Consider the following before you perform a system restore:

- Before running a restore, configure certain settings, such as the shared filesystem (NFS or
  StorageClass), certificates, and DNS because they are not included in the backup.

- Backups cannot be transferred between different versions of Anypoint Platform PCE; therefore, your
  new installation must match the version of your backup.

- The new installation must use the same storage mode (NFS or StorageClass) as the source
  installation. The installer rejects changes to the storage mode on an existing cluster.

To perform the restore, run the following command:

`curl -k <platform-dns>/platform/restore-X POST -H 'Authorization: Bearer ${token}' -H 'Content-Type: application/json' -d '{"backup-file-name": "${backupFileName}.tar.gz"}`

The backup file is stored on the platform shared filesystem.

## Create an InfluxDB Backup

To create an InfluxDB backup, run the this command:

`curl -k <platform-dns>/platform/amv/backup-X POST -H 'Authorization: Bearer ${token}' -H 'Content-Type: application/json' -d '{"backup-file-name": "${backupFileName}.tar.gz"}'`

## Perform an InfluxDB Restore

To perform an InfluxDB restore, run this command:

`curl -k <platform-dns>/platform/amv/restore-X POST -H 'Authorization: Bearer ${token}' -H 'Content-Type: application/json' -d '{"backup-file-name": "${backupFileName}.tar.gz"}'`

The backup file is stored on the platform shared filesystem.

## See Also

- [Managing Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/latest/operating-about)

- [Installing Anypoint Platform Private Cloud](https://docs.mulesoft.com/private-cloud/latest/install-workflow)

- [Upgrade Anypoint Platform Private Cloud](https://docs.mulesoft.com/private-cloud/latest/upgrade)
