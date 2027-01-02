---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a3f892e5044859136b4f66ff45933cf2d77848cbf89dcb006d20bf6ac97a0bbe
title: Harden Your On-Premises Mule Runtime Engine Installation
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/on-premises/latest/hardening-your-mule-installation.md
canonical_url: https://docs.mulesoft.com/on-premises/latest/hardening-your-mule-installation
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bebf65cac9e1d627836e105477f4ff63df95de4094266047a7b53ca386b73a1a
description: MuleSoft Documentation Site
products:
  - On-premises Runtimes
release: "4.13"
latest: true
---
---
product: On-premises Runtimes
version: 4.13
is-latest-version: true
keywords: hardening, FIPS, TLS, cipher suites, keystore, BCFKS, non-root, file permissions, on-premises, on-prem, standalone
---

# Harden Your On-Premises Mule Runtime Engine Installation

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Harden on-premises runtime after Mule applications deploy successfully and before you use the
instance in production. Run as a non-root user, install as a service, restrict file permissions, and
configure TLS or FIPS. This is the Harden stage in [On-Premises Runtimes Overview](https://docs.mulesoft.com/on-premises/latest/).

Use secure configuration files for passwords and keystores. Keep those files outside the Mule
application archive when DevOps must change them without a redeploy.

## Follow the Hardening Checklist

To harden on-premises runtime:

- Run Mule as a non-privileged user.

- Install Mule as a service. See
  [Start and Stop On-Premises Mule Runtime Engine](https://docs.mulesoft.com/on-premises/latest/starting-and-stopping-mule-esb).

- Configure Mule to write logs or temporary files in appropriate locations. Configure logs,
  passwords, and keystore files.

- Make usernames, passwords, and keystores available externally so DevOps can change them.

- Manage certificates in a keystore file.

- Use a separate property file to store usernames and passwords, and secure it using file system
  permissions.

- For FIPS, see
  [FIPS 140-2 Compliance Support](https://docs.mulesoft.com/mule-runtime/latest/fips-140-2-compliance-support) and
  [Download Your License Key](https://docs.mulesoft.com/on-premises/latest/installing-an-enterprise-license#download-your-license-key).

### Run as a Non-Root User

Run on-premises Mule runtime engine as a non-root OS user. Root isn’t required except to bind ports
below 1024. The runtime user must own `$MULE_HOME` and have write permission to the logs directory.

On Linux and Unix, you can run Mule as any user with these caveats:

- You need write permissions to logs directory

- Without root you cannot use ports below 1024

On Windows, you need to be in admin user’s group to run Mule.

## Harden in Layers

By its nature, you can situate Mule in a variety of configurations. The suggested approach to
hardening involves hardening in layers beginning with the operating system, then working up the
stack. The Center for Internet Security (CIS) publishes configuration benchmarks that are widely
used in whole or in part as system hardening guides.

Commercial configuration management and integrity management tools can help you automate management
to the CIS benchmarks. Also, Mule documentation includes a good deal of information on configuring
security. If your application deals in sensitive data, consider using SSL Transport (HTTPS) to
protect it.

On the network security side, security experts recommend using a good stateful inspection network
firewall with a default-deny rule set and exceptions only for justified business needs. Also, any
internet facing server belongs in a DMZ with strong default-deny egress rules on the firewall to
prevent data exfiltration. Furthermore, you can use a network IDS/IPS to monitor and prevent known
attacks. Putting the database on an internal network - not the DMZ - also helps to harden your
installation.

Be sure your software developers are familiar with secure web application coding techniques. At the
very least, they should be familiar with best practices to avoid common web app pitfalls, such as
those listed in OWASP’s top 10 Project.

## Troubleshoot Common Error Messages

### `PKIX path building failed`

TLS trust failed while the on-premises runtime or Runtime Manager agent (`amc_setup`) connected to
an HTTPS endpoint. Import the issuing CA into the JVM truststore or configure the corporate proxy
certificate. This error isn’t a Mule application flow failure.

## See Also

- [On-Premises Runtimes Overview](https://docs.mulesoft.com/on-premises/latest/)

- [Start and Stop On-Premises Mule Runtime Engine](https://docs.mulesoft.com/on-premises/latest/starting-and-stopping-mule-esb)

- [On-Premises Mule Runtime Deployment Model](https://docs.mulesoft.com/on-premises/latest/mule-deployment-model)

- [FIPS 140-2 Compliance Support](https://docs.mulesoft.com/mule-runtime/latest/fips-140-2-compliance-support)

- [Security](https://docs.mulesoft.com/mule-runtime/latest/securing)

- [Harden Mule Runtime on Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/configure-hardening)
