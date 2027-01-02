---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b34c2c910e75ee223f86deb26cb4e1c4e4ee9064bf31c70235fd0d09261607c
title: Manage B2C Commerce Instances in Control Center
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/control_center/b2c_cc_manage_instances.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c_cc_manage_instances.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03bbb7a3e72492233e6c659d2e3fe9b462b25a43c66e33e51f6b455f59f390d6
products:
  - B2C Commerce
---
# Manage B2C Commerce Instances in Control Center

In Control Center, view the status of instances in your organization and perform actions against those instances, provided you have sufficient permissions. When you log in to Control Center, see your organization, your realms, and your instances:

Instance types include:

- **First Party Instance**
  - Primary Instance Group (PIG)–Production, Staging, and Development
  - Secondary Instance Group (SIG)–Sandbox
- **On-Demand Sandbox (ODS)**–Sandbox

When you view a realm, you see the aggregated statuses of the instances contained in the realm.

Search for a specific instance by entering an instance name in the search field.

The following table describes the PIG and SIG statuses shown in Control Center:

| Status                | Description                                                                                                                                                                               | Available actions in Control Center                                  |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| System up and running | The instance is running normally.                                                                                                                                                         | PIG–restart the instance; SIG–restart, stop, or reset the instance   |
| System down           | The instance is down due to a technical problem, not because a user intentionally stopped the instance.                                                                                   | PIG–restart the instance; SIG–start or reset the instance            |
| Administratively down | The instance is down because it was manually stopped by an administrator or by a user with permission to stop the instance. (You can check the audit log to see who stopped an instance.) | PIG–you can start the instance; SIG–start or initialize the instance |
| Starting              | The instance is currently starting.                                                                                                                                                       | PIG–no actions available; SIG–no actions available                   |
| System running Reset  | The instance is in the process of being initialized.                                                                                                                                      | PIG–no actions available; SIG–no actions available                   |
| System running reset  | The instance is in the process of restarting.                                                                                                                                             | PIG–no actions available; SIG–no actions available                   |
| Maintenance           | The label "Maintenance" appears in addition to the instance status when B2C Commerce performs maintenance. No action can be performed by the user during this time.                     | PIG–no actions available; SIG–no actions available                   |

The following table describes the ODS statuses shown in Control Center:

| Status           | Description                                                                           | Available actions in Control Center |
| ---------------- | ------------------------------------------------------------------------------------- | ----------------------------------- |
| Is being deleted | The instance is being deleted. This status is only used with ODS instances.           | ODS–no actions available            |
| Creating         | The ODS instance is being created. This status is only used with SIG ODS instances.   | ODS–no actions available            |
| Stopping         | The ODS instance is being stopped. This status is only used with SIG ODS instances.   | ODS–no actions available            |
| Deleting         | The ODS instance is being Deleted. This status is only used with SIG ODS instances.   | ODS–no actions available            |
| Restarting       | The ODS instance is being Restarted. This status is only used with SIG ODS instances. | ODS–no actions available            |
| New              | The ODS instance is Newly created. This status is only used with SIG ODS instances.   | ODS–start or reset a new instance   |
| Deleted          | The ODS instance is deleted. This status is only used with ODS instances.             | ODS–no actions available            |
| Failed           | The ODS instance failed. This status is only used with ODS instances.                 | ODS–no actions available            |
| Upgrading        | The ODS instance is upgrading. This status is only used with ODS instances.           | ODS–no actions available            |
