---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8cf034ba19e7a9c948566edfc355470a88990a36e000c44332dd7a112bc3cec1
title: RMT Server Initialisation Script Options
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/rmt-install-init-server-opts.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/rmt-install-init-server-opts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 924b3f7d840e9033b8777c0337547f76859c9e6082c1c6e2e1193bfea8246874
description: Reference for RMT Server initialization script options.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# RMT Server Initialisation Script Options

After installing the RMT Server you need to initialise the Server. By default the only required flag you must include when running the initialisation script is `--accepteula`. Other options give you flexibility to customise the installation based on your environment and the security requirements of your enterprise.

\--accepteula

Required.

Indicates you have read and accepted the terms of the End User Licence Agreement (EULA).

\-a <username>

Optional.

Add the provided username to the appropriate groups, instead of the user running the initialise script. This gives the user access to the resources owned by the groups. This is not the same as the Run As user account.

Default: the user running the initialisation script

\-f

Optional.

Bypass warning messages or distribution version check.

\-h | -?

Optional.

Displays the script's help text.

\-q

Optional.

Quiet, suppress output except for errors and warnings.

\--debug

Optional.

Print each command as it is run for debugging purposes. Produces extensive output.

\--default-group=<value>

**Version:** Added in version 2023.1.0.

Optional.

Name of the group that allows authorisation to access Tableau RMT Agent. If specified then `--unprivileged-user` must also be specified.

\---disable-account-creation

**Version:** Added in version 2023.1.0.

Optional.

Accounts/groups, that do not exist, will not be created. If specified, then you must also specify the `--unprivileged-user` parameter and a combination of the `--default-group` and/or other `--rmt-<...>-group` parameters. The user ID and groups those parameters refer to must already exist.

\--enable-fips

**Version:** Added in version 2025.3.0. RHEL 8 Linux only. For more information, see [FIPS Compliance in Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/en-gb/rmt-fips-compliance.htm).

Optional.

Enable FIPS mode in RMT when installing on RHEL 8 computers.

\--rmt-authorised-group=<value>

**Version:** Added in version 2023.1.0.

Optional.

Name of the group that owns the install base install directory and the `install_dir/prerequisites` folder. If specified then `--unprivileged-user` must also be specified.

Default: "`rmtmasterapp`" or `--default-group` value

\--rmt-config-group=<value>

**Version:** Added in version 2023.1.0.

Optional.

Name of the group that owns the `install_dir/master/config` directory. If specified then `--unprivileged-user` must also be specified.

Default: "`rmtmasterconfig`" or `--default-group` value

\--rmt-logs-group=<value>

**Version:** Added in version 2023.1.0.

Optional.

Name of the group that owns the `install_dir/master/logs` directory. If specified then `--unprivileged-user` must also be specified.

Default: "`rmtmasterlogs`" or `--default-group` value

\--rmt-openssl-group=<value>

**Version:** Added in version 2023.1.0.

Optional.

Name of the group that owns the `install_dir/prerequisites/openssl` directory.

Default: "`rmtopenssl`" or `--default-group` value

\--rmt-postgres-app-group=<value>

**Version:** Added in version 2023.1.0.

Optional.

Name of the group that owns the `install_dir/prerequisites/postgresql13` directory.

Default: "`rmtpostgresapp`" or `--default-group` value

\--rmt-postgres-data-group=<value>

**Version:** Added in version 2023.1.0.

Optional.

Name of the group that owns the install\_dir/master/logs directory. If specified then `--unprivileged-user` must also be specified.

Default: "`rmtmasterlogs`" or `--default-group` value

\--rmt-rabbitmq-app-group=<value>

**Version:** Added in version 2023.1.0.

Optional.

Name of the group that owns the `install_dir/prerequisites/rabbitmq` directory.

Default: "`rmtrabbitmqapp`" or `--default-group` value

\--rmt-rabbitmq-data-group=<value>

**Version:** Added in version 2023.1.0.

Optional.

Name of the group that owns the `install_dir/data/rabbitmq` directory.

Default: "`rmtrabbitmqdata`" or `--default-group` value

\--unprivileged-user=<value>

**Version:** Added in version 2023.1.0.

Optional.

Name of the unprivileged user account to run Tableau RMT Master. You cannot change the account after initialising RMT.

Default: "`tabrmt-master`"