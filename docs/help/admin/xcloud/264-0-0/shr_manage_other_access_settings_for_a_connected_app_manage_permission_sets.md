---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2007ce7703165e2bd5fce131c30152b4121a8fc77a95890f6a84c1031edbef09
title: "Manage Other Access Settings for a Connected App: Manage Permission Sets Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_manage_other_access_settings_for_a_connected_app_manage_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_manage_other_access_settings_for_a_connected_app_manage_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f0c8361d81457c2615efe119ef4e9289f049558115731f6700929436b40f9fb
description: This security setting enables Salesforce admins to restrict application access to specific users by mapping targeted permission sets to the connected app.
products:
  - Security
release: "264"
---
# Manage Other Access Settings for a Connected App: Manage Permission Sets Control

This security setting enables Salesforce admins to restrict application access to specific users by mapping targeted permission sets to the connected app.

## Control Name

Connected Apps: Manage Other Access Settings for a Connected App: Manage Permission Sets

## Recommended Configuration

Manage Permission Sets.

## Control Overview

This security setting enables Salesforce admins to restrict application access to specific users by mapping targeted permission sets to the connected app, making sure that only those with the explicit assignment can authenticate.

## Security Risk If Not Configured

Excessive permission set grants for connected apps lead to a vulnerability where integrated tools exfiltrate data far beyond their intended business need by operating under the context of over-privileged user sessions.

## Threat Scenarios

An admin inadvertently assigns a broad, catch-all permission set to a Data Loader tool, giving the integration access and modify sensitive executive compensation records that should have remained restricted to a small subset of HR users.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Failure to implement permission-set-based gating facilitates unauthorized lateral data movement across integrated platforms and significantly expands the potential attack surface during a user credential compromise.

## Higher Risk When

When the application is configured with the full access scope or when the assigned permission set includes system-level modify-all-data capabilities.

## Low Risk When

If the org uses task-specific permission sets that adhere to the principle of least privilege, granting the connected app only the minimum object-level permissions required for its function.

## Business and Integration Considerations

Using permission sets is the secure standard for granting granular, individual-level access to apps, whereas profiles are better suited for broad, role-based application deployments across entire departments.

## Recommended Remediation

Go to the Manage Connected Apps page, select the specific application, click Manage Permission Sets, and select only the specific sets required to authorize the intended user group.

## Security Health Review Guidance

Security Health Review identifies the use of permission sets for application authorization as a strongly recommended standard to enforce identity-centric security and prevent the over-provisioning of data access to external integrations.

#### See Also

- [Manage Other Access Settings for a Connected App](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_manage_additional_settings.htm&type=5&language=en_US)