---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 637b171e675d4f5e88c3b4068d23ebe55dec9a4766fb9877b28a369ac44624b7
title: Set Required Admin Permissions to Manage NPSP Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_set_required_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_set_required_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad7e6a58178e12ec38e530e8274cd5ac64f902b559e850130f7d652fa0a43063
description: Almost all Nonprofit Success Pack (NPSP) configuration is managed from the NPSP Settings tab. In NPSP Settings, you can change key NPSP behaviors, turn on NPSP features, run a system health check, and view error logs. System admins and users with a profile containing the necessary permissions can access the NPSP settings.
products:
  - Nonprofit
release: "264"
---
# Set Required Admin Permissions to Manage NPSP Settings

Almost all Nonprofit Success Pack (NPSP) configuration is managed from the NPSP Settings tab. In NPSP Settings, you can change key NPSP behaviors, turn on NPSP features, run a system health check, and view error logs. System admins and users with a profile containing the necessary permissions can access the NPSP settings.

To grant a profile access to manage NPSP Settings, [add these system permissions](https://help.salesforce.com/articleview?id=users_profiles_system_perms.htm&type=5) to the appropriate user profile.

- Author Apex
- Customize Application
- Modify All Data

These permissions also grant access to many areas of Setup as well as edit access to all records in your Salesforce org. Don't grant these permissions lightly! If you're not an experienced Salesforce admin, ask for help before making any of these changes.

## Troubleshoot NPSP Settings Access

If you can’t access NPSP Settings in your sandbox or production environments, try these troubleshooting tips.

- Make sure that NPSP is installed correctly.
- Make sure that the required Apex class permission is assigned to the user.

See Also:

- [Troubleshoot the Nonprofit Success Pack](https://help.salesforce.com/s/articleView?id=sfdo.npsp_troubleshoot.htm&language=en_US)