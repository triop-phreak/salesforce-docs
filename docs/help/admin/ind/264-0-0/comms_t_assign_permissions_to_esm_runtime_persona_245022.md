---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa12633f38dbc6980f83508c99cde279c4f16558638b38b0cc666e0547e58bb9
title: Assign Permissions to ESM Runtime Persona
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_assign_permissions_to_esm_runtime_persona_245022.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_assign_permissions_to_esm_runtime_persona_245022.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26e9ff404d282daacdbf55f26cd485dd25cf7f3a530757c54a3ac4e29da1f191
description: To create a user with a service agent persona, you must assign the required permissions set licenses, managed permission sets, and object-level permissions as recommended in the sample permission sets.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Assign Permissions to ESM Runtime Persona

To create a user with a service agent persona, you must assign the required permissions set licenses, managed permission sets, and object-level permissions as recommended in the sample permission sets.

See Also: See [Enterprise Sales Management Personas and Required Permission Sets](https://help.salesforce.com/s/articleView?id=ind.comms_t_enterprise_sales_management_personas_and_required_permission_sets_244947.htm&release=264.0.0&type=5 "Enterprise Sales Management provides one sample persona - Enterprise Sales Management Runtime. This recommended persona enables you to fully experience the features and functionalities offered by Enterprise Sales Management.").

For the ESM Runtime persona, verify if the following component access is assigned to the user:

1. Grant the user access to Vlocity Document Template:
    1. Switch to Classic View.
    2. Click the **+** on the tab bar.
    3. Search for Libraries and click **Libraries**.
    4. Under My Libraries, click **Vlocity Document Template**.
    5. Click **Add Members**.
    6. Search for the user and add the user.
    7. Click **Next**.
    8. Grant the **Viewer** permission.
    9. Click **Save**.
2. Assign the OmniStudio User and Communications Cloud Plus Runtime permission sets to the user.