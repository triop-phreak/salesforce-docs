---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a19110146050eb72710d732ff2d94781470b494384ed7d4f5bba3f1cfcbec636
title: Gather Environment Information
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/private-cloud/3.2/prereq-other.md
canonical_url: https://docs.mulesoft.com/private-cloud/3.2/prereq-other
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b8339821701cd571a29a35aa5b73faf8f96bc3406afb73e149cb7a1226e939c1
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "3.2"
latest: false
---
---
product: Anypoint Platform Private Cloud Edition
version: 3.2
---

# Gather Environment Information

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

During installation, you will be asked to provide the following information:

- Your Anypoint Platform Private Cloud Edition license file. For example, `license.pem`. Contact
  your MuleSoft representative for assistance.

- Name and location of the installation package. For example,
  `/home/ec2-user/anypoint-2.0.3-installer.tar.gz`. Contact your MuleSoft representative for
  assistance.

- AWS credentials

  - Admin ID

  - Admin email address

  - Admin password

- IP address for each server in the cluster

- Device names

  - System state directory

  - Application data

  - etcd

  - Docker

- NFS server information

  - DNS for NFS server

  - NFS server path

  - PLATFORM\_DNS (The DNS must be configured to the NFS server.)

- Anypoint Platform organization and administrator:

  - Administrator username

  - Administrator email

  - Administrator password

- SMTP server credentials

  - Host name

  - Port used to communicate to your SMTP server

  - User name to authenticate to your SMTP server

  - SMTP password

## See Also

- [Hardware Prerequisites](https://docs.mulesoft.com/private-cloud/3.2/prereq-hardware)

- [Software Prerequisites](https://docs.mulesoft.com/private-cloud/3.2/prereq-software)

- [Network Prerequisites](https://docs.mulesoft.com/private-cloud/3.2/prereq-network)

- [NFS Server Prerequisites](https://docs.mulesoft.com/private-cloud/3.2/verify-nfs)
