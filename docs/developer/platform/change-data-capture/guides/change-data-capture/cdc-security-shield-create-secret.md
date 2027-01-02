---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27d93965f42c2d2ed31679d86da17b68e241b7e387b8a4546e847b5596d60314
title: Generate an Event Bus Tenant Secret
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-security-shield-create-secret.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-security-shield-create-secret.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 969e12baa5df81970252a3e23d61ba8c461a45368542e62bf0697d691ec1fdd2
products:
  - Salesforce Platform
---

# Generate an Event Bus Tenant Secret

To enable encryption of change events, first generate an event bus tenant secret.

**Prerequisites:**

| User Permissions Needed       |                        |
| ----------------------------- | ---------------------- |
| **To manage tenant secrets:** | Manage Encryption Keys |

Only authorized users can generate tenant secrets from the Platform Encryption page. Ask your Salesforce admin to assign the Manage Encryption Keys permission to you.

Before generating an Event Bus tenant secret, you must have an active Fields and Files (Probabilistic) or Fields (Deterministic) tenant secret. For instructions, see [Generate a Tenant Secret with Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ui_setup.htm&type=5) in Salesforce Help.

**Steps:**

1.  From Setup, in the Quick Find box, enter `Platform Encryption`, and then select **Key Management**.

2.  In the Key Management Table, select **Event Bus**.

3.  Click **Generate Tenant Secret** or, to upload a customer-supplied tenant secret, click **Bring Your Own Key**.

    ![Generate a tenant secret in the Key Management page](https://developer.salesforce.com/media/change-data-capture/pe-encryption-eventbus.png)

**note:** - You can generate or rotate an event bus tenant secret once every 7 days.
- You can also generate a tenant secret through SOAP API or REST API using the TenantSecret object and the Type field value of EventBus. For more information, see [TenantSecret](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_tenantsecret.htm) in the [Object Reference for Salesforce and Lightning Platform](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_concepts.htm).

**See Also**

- [_Salesforce Help_: Generate a Tenant Secret with Salesforce](https://help.salesforce.com/articleView?id=security_pe_ui_setup.htm&type=5)
