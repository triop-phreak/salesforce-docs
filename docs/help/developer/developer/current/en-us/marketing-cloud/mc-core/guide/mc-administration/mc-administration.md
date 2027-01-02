---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e13d1caafb3c640bba5f317bc2e76e4d7cf4b6d044c90a4909d7b29591c041a
title: Configure Your Marketing Cloud Next Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/guide/mc-administration/mc-administration.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-administration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25aab6401f7db5a979caaf1e1effa0f61bb5b134eda57b6f77bc2bbfd8132e17
products:
  - Marketing Cloud Next
---
# Configure Your Marketing Cloud Next Org

To get started, install and deploy data and configure your users.

## Deploy Data Kits

To use Marketing Cloud, first deploy data kits in Data 360. An administrator can deploy these data kits in the Salesforce web app. See _Salesforce Help_: [Configure Your Marketing Data](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_data_kits_ref.htm).

## Set Up Marketing Users

Create accounts for each marketing user, and apply the permissions they require to do their job. We recommend that you use one of these permission sets.

- Marketing Cloud Admin

  - : This permission set provides access to most tasks in Salesforce Setup and full control on campaigns, segments, and flows.

- Marketing Cloud Manager

  - : This permission set gives full control to manage campaigns, segments, and campaign (non-admin) flows.

For more information, see [Assign Permission Sets for Marketing Cloud](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_perms_assign.htm).

To complete setup, your org needs a Data Cloud Architect to install data kits, deploy data streams, and configure identity resolution rules. For more information about creating Data Cloud Architects, see [Data 360 Standard Permission Sets](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm).

## See Also

- [View and Manage Users](https://help.salesforce.com/s/articleView?id=platform.admin_users.htm)
