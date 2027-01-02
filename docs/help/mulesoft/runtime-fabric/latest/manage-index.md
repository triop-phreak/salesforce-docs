---
product: Runtime Fabric
version: 3.0
is-latest-version: true
---

# Managing Runtime Fabric

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To manage Anypoint Runtime Fabric, review the following topics:

- [Viewing Runtime Fabric Health Details](view-health)  
  Use Anypoint Runtime Manager to view the health of your Anypoint Runtime Fabric clusters.

- [High Availability and Disaster Recovery](rtf-ha-dr)  
  Design Runtime Fabric deployments to stay available during component failures and to recover from
  disasters while minimizing downtime and data loss.

- [Using RTFCTL Tool](install-rtfctl)  
  Use the `rtfctl` command line tool to install, configure, upgrade, uninstall, troubleshoot, back
  up, and restore Runtime Fabric. Additionally, you can manage deployed Mule apps, protect Mule app
  values, and install and replace Mule license keys.

- [Replacing a Mule License Key](replace-license-key)  
  Use the `rtfctl` command line tool to replace an expired Mule license key.

- [Downgrading Runtime Fabric Version](downgrade-runtime-fabric)  
  Use the `rtfctl` command line tool or Helm to downgrade Runtime Fabric versions.

- [Migrating to Helm Managed Runtime Fabric](migrate-helm)  
  Migrate to Helm native for Runtime Fabrics that were installed using `rtfctl`.

- [Enabling Forwarding When Using firewalld](prereq-firewalld-forwarding)  
  Enable forwarding on the docker device, if you are using `firewalld` with a Red Hat Enterprise
  Linux (RHEL) 7.x operating system.

## See Also

- [Setting Up Runtime Fabric](setting-up-runtime-fabric)

- [Hardening Runtime Fabric](hardening-runtime-fabric)
