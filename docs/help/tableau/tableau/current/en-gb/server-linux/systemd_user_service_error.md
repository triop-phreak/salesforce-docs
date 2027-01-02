---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ba326a4f2c3e1b5b2c04f28415778817e8537813502a9bd3a614c28a7f08accd
title: systemd User Service Failures
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/systemd_user_service_error.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/systemd_user_service_error.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a06066c4ead692b8213c87aeabb56ab1b8c43338b95472ec6d9bd24c4c2248a4
description: Troubleshoot systemd user service failures on Tableau Server for Linux.
---
[Skip to main content](#main-content)

# systemd User Service Failures

You may receive one of the following errors when upgrading or when running `initialize-tsm` during a fresh installation:

- "Failed to get D-Bus connection: No such file or directory"
- "$XDG\_RUNTIME\_DIR not found"
- "systemd unit user@<userID> is not running. Check /var/log/messages or /var/log/syslog."

## Background

As of 2018.1, Tableau Server uses the `systemd` user service to manage processes. This means there is a `systemd` process that runs as the unprivileged user. By default, Tableau Server Setup creates an unprivileged account named `tableau`. The Tableau Server processes are spawned from the `systemd` process and not the system-wide `systemd` process, which runs as root.

**Important**: This troubleshooting note applies primarily to RHEL 7-based distros. However, if you see one of these errors, it's possible that the same issues exist on Ubuntu distros.

The `systemd` user service is not used as commonly as the normal `systemd` process manager. Red Hat disabled the `systemd` user service in RHEL 7 (and thereby all distros that come from RHEL, like CentOS, Oracle Linux 7, Amazon Linux 2). However, RedHat has assured Tableau that running the `systemd` user service is supported as long as the service is re-enabled.

## Upgrading from Tableau Server on Linux 10.5

If you are upgrading from Tableau Server 10.5, check that the unprivileged user has a valid shell and home directory. For Tableau Server 10.5, Tableau deliberately created the unprivileged user with shell set to `/sbin/nologin` and home directory "`/`". If the unprivileged user was created by `initialize-tsm`, then during upgrade to 2018.1 Tableau updates the shell and home directory.

However, if you created the unprivileged user during the initial installation of 10.5, then you will get an error when trying to upgrade.

To fix this, you must set the shell to `/sbin/nologin` and the home directory "`/`", and then run upgrade again.

## Fresh installation error troubleshooting

Verify that the `systemd` user service is running.

Check by running the command, `ps -fww $(pgrep -f "systemd --user")`

If the `systemd` user service is not running, then something prevented it from starting.

Follow this list to troubleshoot:

- Check the logs in `/var/log/messages`
- Run `journalctl`
- Verify that any customisation that you may have done to your PAM configuration includes has not removed `pam_systemd.so`.
    
    If the RHEL 7 PAM file, `/etc/pam.d/system-auth` is missing the following line:
    
    `-session optional pam_systemd.so`
    
    then it must be added back for Tableau Server to function.
- If `-session optional pam_systemd.so` is present in your PAM configuration, the user service cannot start, and the error message `$XDG_RUNTIME_DIR not found` is showing in `/var/log/messages` , do not attempt to set the environmental variable. In this scenario, the error is not accurate.
    
    The real error is that the PAM module `pam_systemd.so` is unable to allocate the user session. The default configuration suppresses error messages from `pam_systemd.so`. To surface error messages and debug messages, change the line in `/etc/pam.d/system-auth` from `-session optional pam_systemd.so` to `session optional pam_systemd.so debug`. (Removing the leading hyphen will surface the error messages, and adding `debug` will surface more verbose logging.)
    
    Now you can look in `/var/log/messages`, `/var/log/secure` and `/var/log/audit/audit.log` files to see error messages.

## Example

You may see the following error message:

```
systemd
```

In this case, searching the error online leads to the Redhat KB article, [https://access.redhat.com/solutions/2460611](https://access.redhat.com/solutions/2460611).

The article recommends updating the `selinux-policy` package by running `sudo yum update selinux-policy`.

In some cases, upgrading from version 3.12.X to 3.13.X fixes a `$XDG_RUNTIME_DIR not found` problem. Be sure to run `sudo reboot` after updating the package.